import {
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import {
  AlignCenterHorizontal,
  AlignCenterVertical,
  AlignEndVertical,
  AlignLeft,
  AlignRight,
  AlignStartVertical,
  ChevronLeft,
  Copy,
  DoorOpen,
  LayoutGrid,
  MousePointer2,
  Plus,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  Redo2,
  RotateCcw,
  RotateCw,
  Square,
  Trash2,
  Undo2,
  UserMinus,
  UserPlus,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { toast } from "sonner";
import {
  alignItems,
  clamp,
  cleanPerson,
  cloneFloor,
  duplicated,
  emptyPerson,
  initials,
  intersects,
  makeItem,
  mapBuilding,
  mapFloor,
  moveInList,
  rotated,
  snapValue,
  uid,
  type AlignMode,
  type Floor,
  type Item,
  type ItemKind,
} from "@/lib/campus";
import { useCampus } from "@/components/campus/store";
import { Button, Field, Modal } from "@/components/campus/ui";
import {
  bindDrag,
  clientToPercent,
  Viewport,
  type ViewportHandle,
} from "@/components/campus/viewport";

const WORLD_W = 1200;
const WORLD_H = 800;
const FLOOR_NAMES = ["Erdgeschoss", "1. Obergeschoss", "2. Obergeschoss", "Keller"];

type Tool = "select" | ItemKind;

export function Studio() {
  const {
    campus,
    buildingId,
    floorId,
    focusId,
    setFloorId,
    setFocusId,
    closeBuilding,
    commit,
    patch,
    beginGesture,
    endGesture,
    undo,
    redo,
    canUndo,
    canRedo,
  } = useCampus();
  const building = campus.buildings.find((b) => b.id === buildingId) ?? null;
  const floor = building?.floors.find((f) => f.id === floorId) ?? building?.floors[0] ?? null;
  const [selected, setSelected] = useState<string[]>([]);
  const [tool, setTool] = useState<Tool>("select");
  const [snap, setSnap] = useState(true);
  const [multi, setMulti] = useState(false);
  const [zoomLabel, setZoomLabel] = useState(100);
  const [floorPanelOpen, setFloorPanelOpen] = useState(true);
  const [inspectorOpen, setInspectorOpen] = useState(true);
  const [addFloorOpen, setAddFloorOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const viewRef = useRef<ViewportHandle>(null);
  const movedRef = useRef(false);
  const selectedRef = useRef(selected);
  const toolRef = useRef(tool);
  const multiRef = useRef(multi);
  const snapRef = useRef(snap);
  selectedRef.current = selected;
  toolRef.current = tool;
  multiRef.current = multi;
  snapRef.current = snap;

  useEffect(() => {
    setSelected((ids) => {
      const next = ids.filter((id) => floor?.items.some((item) => item.id === id));
      return next.length === ids.length ? ids : next;
    });
  }, [floor?.id]);

  useEffect(() => {
    if (!focusId || !floor?.items.some((item) => item.id === focusId)) return;
    setSelected([focusId]);
    setTool("select");
    setFocusId(null);
  }, [focusId, floor?.id, floor?.items, setFocusId]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [data-ui]")) return;
      if (!building || !floor) return;
      const ids = selectedRef.current;
      const meta = event.metaKey || event.ctrlKey;
      if (meta && event.key.toLowerCase() === "z") {
        event.preventDefault();
        if (event.shiftKey) redo();
        else undo();
        return;
      }
      if (meta && event.key.toLowerCase() === "d") {
        event.preventDefault();
        duplicateIds(ids);
        return;
      }
      if (event.key === "Escape") setSelected([]);
      if ((event.key === "Delete" || event.key === "Backspace") && ids.length) {
        event.preventDefault();
        removeIds(ids);
      }
      const nudge: Record<string, [number, number]> = {
        ArrowLeft: [-1, 0],
        ArrowRight: [1, 0],
        ArrowUp: [0, -1],
        ArrowDown: [0, 1],
      };
      const delta = nudge[event.key];
      if (delta && ids.length) {
        event.preventDefault();
        const step = snapRef.current ? 2 : 1;
        commit((c) =>
          mapFloor(c, building.id, floor.id, (f) => ({
            ...f,
            items: f.items.map((item) =>
              ids.includes(item.id)
                ? {
                    ...item,
                    x: clamp(item.x + delta[0] * step, 0, 100 - item.w),
                    y: clamp(item.y + delta[1] * step, 0, 100 - item.h),
                  }
                : item,
            ),
          })),
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!building) return null;

  const selectedItems = floor?.items.filter((item) => selected.includes(item.id)) ?? [];

  function place(kind: ItemKind, x: number, y: number) {
    if (!building || !floor) return;
    if (x < 0 || y < 0 || x > 100 || y > 100) return;
    const item = makeItem(floor.items, kind, x, y);
    commit((c) => mapFloor(c, building.id, floor.id, (f) => ({ ...f, items: [...f.items, item] })));
    setSelected([item.id]);
    setTool("select");
  }

  function removeIds(ids: string[]) {
    if (!building || !floor || !ids.length) return;
    commit((c) =>
      mapFloor(c, building.id, floor.id, (f) => ({
        ...f,
        items: f.items.filter((item) => !ids.includes(item.id)),
      })),
    );
    setSelected([]);
  }

  function duplicateIds(ids: string[]) {
    if (!building || !floor || !ids.length) return;
    const copies = floor.items.filter((item) => ids.includes(item.id)).map(duplicated);
    commit((c) =>
      mapFloor(c, building.id, floor.id, (f) => ({ ...f, items: [...f.items, ...copies] })),
    );
    setSelected(copies.map((item) => item.id));
    toast.success(copies.length === 1 ? "Kopiert" : `${copies.length} kopiert`);
  }

  function align(mode: AlignMode) {
    if (!building || !floor) return;
    commit((c) =>
      mapFloor(c, building.id, floor.id, (f) => ({
        ...f,
        items: alignItems(f.items, selectedRef.current, mode),
      })),
    );
  }

  function updateItem(id: string, recipe: (item: Item) => Item) {
    if (!building || !floor) return;
    commit((c) =>
      mapFloor(c, building.id, floor.id, (f) => ({
        ...f,
        items: f.items.map((item) => (item.id === id ? recipe(item) : item)),
      })),
    );
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <header className="flex items-center gap-2 border-b border-line px-2 py-2 md:px-3">
        <Button variant="ghost" size="icon" onClick={closeBuilding} aria-label="Zum Lageplan">
          <ChevronLeft size={18} />
        </Button>
        <div className="min-w-0 flex-1">
          <div className="truncate text-lg font-semibold leading-tight">{building.code}</div>
          <input
            aria-label="Bezeichnung des Gebäudes"
            defaultValue={building.name}
            key={`${building.id}-${building.name}`}
            placeholder="Bezeichnung"
            className="w-full truncate bg-transparent text-sm text-muted outline-none"
            onBlur={(event) => {
              const name = event.target.value.trim();
              if (name === building.name) return;
              commit((c) => mapBuilding(c, building.id, (b) => ({ ...b, name })));
            }}
          />
        </div>
        <Button variant="primary" onClick={() => setAddFloorOpen(true)}>
          <Plus size={18} />
          <span className="hidden sm:inline">Etage</span>
        </Button>
      </header>

      <div className="flex gap-2 overflow-x-auto border-b border-line px-3 py-2 lg:hidden">
        {building.floors.map((entry) => (
          <button
            key={entry.id}
            type="button"
            onClick={() => setFloorId(entry.id)}
            className={`h-10 shrink-0 rounded-sm px-3 text-sm font-medium ${
              floor?.id === entry.id ? "bg-ink text-rail-fg" : "border border-line bg-surface"
            }`}
          >
            {entry.name}
          </button>
        ))}
        {!building.floors.length && (
          <span className="self-center text-sm text-muted">Noch keine Etage</span>
        )}
      </div>

      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <aside
          className={`hidden shrink-0 flex-col border-r border-line bg-surface transition-[width] duration-200 lg:flex ${floorPanelOpen ? "lg:w-48" : "lg:w-12"}`}
        >
          <div className="flex h-12 shrink-0 items-center justify-between border-b border-line px-2">
            {floorPanelOpen && <span className="pl-1 text-sm font-medium">Etagen</span>}
            <Button
              size="icon"
              variant="ghost"
              aria-label={floorPanelOpen ? "Etagenleiste einklappen" : "Etagenleiste ausklappen"}
              onClick={() => setFloorPanelOpen((open) => !open)}
            >
              {floorPanelOpen ? <PanelLeftClose size={18} /> : <PanelLeftOpen size={18} />}
            </Button>
          </div>
          {floorPanelOpen && (
            <div className="min-h-0 flex-1 overflow-auto p-2">
              {building.floors.map((entry, index) => (
                <div key={entry.id} className={floor?.id === entry.id ? "rounded-sm bg-bg" : ""}>
                  <button
                    type="button"
                    onClick={() => setFloorId(entry.id)}
                    className="w-full px-2 py-2 text-left"
                  >
                    <span className="block text-sm font-medium">{entry.name}</span>
                    <span className="text-xs text-muted">
                      {entry.items.filter((item) => item.kind === "desk").length} Tische
                    </span>
                  </button>
                  {floor?.id === entry.id && (
                    <div className="flex gap-1 px-1 pb-2">
                      <Button
                        size="icon"
                        aria-label="Etage nach oben"
                        onClick={() =>
                          commit((c) =>
                            mapBuilding(c, building.id, (b) => ({
                              ...b,
                              floors: moveInList(b.floors, index, -1),
                            })),
                          )
                        }
                      >
                        <span className="text-xs">↑</span>
                      </Button>
                      <Button
                        size="icon"
                        aria-label="Etage nach unten"
                        onClick={() =>
                          commit((c) =>
                            mapBuilding(c, building.id, (b) => ({
                              ...b,
                              floors: moveInList(b.floors, index, 1),
                            })),
                          )
                        }
                      >
                        <span className="text-xs">↓</span>
                      </Button>
                    </div>
                  )}
                </div>
              ))}
              {!building.floors.length && (
                <p className="px-2 py-3 text-sm text-muted">Legen Sie die erste Etage an.</p>
              )}
            </div>
          )}
        </aside>

        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          {floor ? (
            <>
              <div className="flex items-center gap-2 border-b border-line px-3 py-2">
                <input
                  aria-label="Name der Etage"
                  key={floor.id + floor.name}
                  defaultValue={floor.name}
                  className="h-11 min-w-0 flex-1 rounded-sm border border-line bg-surface px-3 text-sm font-medium"
                  onBlur={(event) => {
                    const name = event.target.value.trim();
                    if (!name || name === floor.name) return;
                    commit((c) => mapFloor(c, building.id, floor.id, (f) => ({ ...f, name })));
                  }}
                />
                <Button
                  size="icon"
                  aria-label="Etage duplizieren"
                  onClick={() => {
                    const copy = cloneFloor(floor, `${floor.name} Kopie`);
                    commit((c) =>
                      mapBuilding(c, building.id, (b) => ({ ...b, floors: [...b.floors, copy] })),
                    );
                    setFloorId(copy.id);
                    toast.success("Etage dupliziert");
                  }}
                >
                  <Copy size={16} />
                </Button>
                <Button
                  size="icon"
                  variant="danger"
                  aria-label="Etage löschen"
                  onClick={() => setConfirmDelete(true)}
                >
                  <Trash2 size={16} />
                </Button>
              </div>
              <div className="flex gap-1 overflow-x-auto border-b border-line px-2 py-2">
                <ToolButton
                  active={tool === "select"}
                  label="Wählen"
                  onClick={() => setTool("select")}
                >
                  <MousePointer2 size={16} />
                </ToolButton>
                <ToolButton active={tool === "desk"} label="Tisch" onClick={() => setTool("desk")}>
                  <Square size={16} />
                </ToolButton>
                <ToolButton active={tool === "room"} label="Raum" onClick={() => setTool("room")}>
                  <DoorOpen size={16} />
                </ToolButton>
                <ToolButton
                  active={tool === "zone"}
                  label="Bereich"
                  onClick={() => setTool("zone")}
                >
                  <LayoutGrid size={16} />
                </ToolButton>
                <ToolButton active={snap} label="Raster" onClick={() => setSnap((v) => !v)}>
                  <span className="text-xs font-medium">#</span>
                </ToolButton>
                <ToolButton active={multi} label="Mehrfach" onClick={() => setMulti((v) => !v)}>
                  <span className="text-xs font-medium">+</span>
                </ToolButton>
                <Button size="icon" aria-label="Rückgängig" disabled={!canUndo} onClick={undo}>
                  <Undo2 size={16} />
                </Button>
                <Button size="icon" aria-label="Wiederholen" disabled={!canRedo} onClick={redo}>
                  <Redo2 size={16} />
                </Button>
                <Button
                  size="icon"
                  aria-label="Auswahl kopieren"
                  disabled={!selected.length}
                  onClick={() => duplicateIds(selected)}
                >
                  <Copy size={16} />
                </Button>
                {selected.length > 1 &&
                  (
                    [
                      ["left", AlignLeft, "Links"],
                      ["hcenter", AlignCenterHorizontal, "Horizontal mittig"],
                      ["right", AlignRight, "Rechts"],
                      ["top", AlignStartVertical, "Oben"],
                      ["vcenter", AlignCenterVertical, "Vertikal mittig"],
                      ["bottom", AlignEndVertical, "Unten"],
                    ] as const
                  ).map(([mode, Icon, label]) => (
                    <Button key={mode} size="icon" aria-label={label} onClick={() => align(mode)}>
                      <Icon size={16} />
                    </Button>
                  ))}
              </div>
              <div className="relative min-h-0 flex-1">
                <Viewport
                  ref={viewRef}
                  worldW={WORLD_W}
                  worldH={WORLD_H}
                  fitKey={floor.id}
                  worldClassName="floor-world"
                  className="h-full w-full"
                  onZoom={(z) => setZoomLabel(Math.round(z * 100))}
                  onTap={(point) => {
                    if (tool === "select") setSelected([]);
                    else place(tool, point.x, point.y);
                  }}
                  onMarquee={(rect) => {
                    if (!floor) return;
                    setSelected(
                      floor.items
                        .filter((item) => item.kind !== "zone" && intersects(item, rect))
                        .map((item) => item.id),
                    );
                  }}
                >
                  {floor.items.map((item) => (
                    <PlanItem
                      key={item.id}
                      item={item}
                      zoom={zoomLabel / 100 || 1}
                      selected={selected.includes(item.id)}
                      onPointerDown={(event) => {
                        const activeTool = toolRef.current;
                        if (activeTool !== "select") {
                          if (item.kind === "zone" && activeTool !== "zone") {
                            const point = clientToPercent(
                              event.currentTarget,
                              event.clientX,
                              event.clientY,
                            );
                            event.stopPropagation();
                            event.preventDefault();
                            if (point) place(activeTool, point.x, point.y);
                            return;
                          }
                          setTool("select");
                        }
                        const coarse =
                          typeof window !== "undefined" &&
                          window.matchMedia("(pointer: coarse)").matches;
                        const already = selectedRef.current.includes(item.id);
                        const extend =
                          event.shiftKey || event.metaKey || event.ctrlKey || multiRef.current;
                        if (!already && !extend && coarse) {
                          event.stopPropagation();
                          const sx = event.clientX;
                          const sy = event.clientY;
                          let moved = false;
                          let lx = sx;
                          let ly = sy;
                          const move = (ev: PointerEvent) => {
                            if (Math.hypot(ev.clientX - sx, ev.clientY - sy) > 5) moved = true;
                            viewRef.current?.panBy(ev.clientX - lx, ev.clientY - ly);
                            lx = ev.clientX;
                            ly = ev.clientY;
                          };
                          const up = () => {
                            window.removeEventListener("pointermove", move);
                            window.removeEventListener("pointerup", up);
                            if (!moved)
                              setSelected(
                                extend ? toggleId(selectedRef.current, item.id) : [item.id],
                              );
                          };
                          window.addEventListener("pointermove", move);
                          window.addEventListener("pointerup", up);
                          return;
                        }
                        const ids = extend
                          ? toggleId(selectedRef.current, item.id)
                          : already
                            ? selectedRef.current
                            : [item.id];
                        if (!ids.includes(item.id)) {
                          event.stopPropagation();
                          setSelected(ids);
                          return;
                        }
                        setSelected(ids);
                        const starts = new Map(
                          floor.items
                            .filter((row) => ids.includes(row.id))
                            .map((row) => [row.id, { x: row.x, y: row.y }]),
                        );
                        bindDrag(event, {
                          onStart: beginGesture,
                          onMove: (dx, dy) => {
                            patch((c) =>
                              mapFloor(c, building.id, floor.id, (f) => ({
                                ...f,
                                items: f.items.map((row) => {
                                  const start = starts.get(row.id);
                                  if (!start) return row;
                                  return {
                                    ...row,
                                    x: clamp(
                                      snapValue(start.x + dx, snapRef.current),
                                      0,
                                      100 - row.w,
                                    ),
                                    y: clamp(
                                      snapValue(start.y + dy, snapRef.current),
                                      0,
                                      100 - row.h,
                                    ),
                                  };
                                }),
                              })),
                            );
                          },
                          onEnd: (moved) => {
                            movedRef.current = moved;
                            endGesture();
                          },
                        });
                      }}
                      onClick={(event) => {
                        event.stopPropagation();
                        if (movedRef.current) {
                          movedRef.current = false;
                          return;
                        }
                      }}
                      onResize={(event) => {
                        const start = { w: item.w, h: item.h };
                        bindDrag(event, {
                          onStart: beginGesture,
                          onMove: (dx, dy) => {
                            patch((c) =>
                              mapFloor(c, building.id, floor.id, (f) => ({
                                ...f,
                                items: f.items.map((row) =>
                                  row.id === item.id
                                    ? {
                                        ...row,
                                        w: clamp(
                                          snapValue(start.w + dx, snapRef.current),
                                          4,
                                          100 - row.x,
                                        ),
                                        h: clamp(
                                          snapValue(start.h + dy, snapRef.current),
                                          4,
                                          100 - row.y,
                                        ),
                                      }
                                    : row,
                                ),
                              })),
                            );
                          },
                          onEnd: () => endGesture(),
                        });
                      }}
                    />
                  ))}
                </Viewport>
                <div className="pointer-events-none absolute inset-0">
                  <div className="pointer-events-auto absolute top-3 right-3 flex gap-1">
                    <Button
                      size="icon"
                      aria-label="Verkleinern"
                      onClick={() => viewRef.current?.zoomBy(0.85)}
                    >
                      <ZoomOut size={18} />
                    </Button>
                    <Button
                      className="min-w-16 tabular-nums"
                      onClick={() => viewRef.current?.fit()}
                    >
                      {zoomLabel}%
                    </Button>
                    <Button
                      size="icon"
                      aria-label="Vergrößern"
                      onClick={() => viewRef.current?.zoomBy(1.18)}
                    >
                      <ZoomIn size={18} />
                    </Button>
                  </div>
                  {tool !== "select" && (
                    <p className="pointer-events-none absolute bottom-3 left-3 rounded-sm bg-surface/90 px-2 py-1 text-xs text-muted">
                      Auf den Plan tippen, um{" "}
                      {tool === "desk"
                        ? "einen Tisch"
                        : tool === "room"
                          ? "einen Raum"
                          : "einen Bereich"}{" "}
                      zu setzen
                    </p>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="grid flex-1 place-items-center px-6 text-center">
              <div>
                <p className="font-medium">Noch keine Etage</p>
                <p className="mt-1 text-sm text-muted">
                  Jede Ebene bekommt eigene Tische, Räume und Bereiche.
                </p>
                <Button className="mt-4" variant="primary" onClick={() => setAddFloorOpen(true)}>
                  <Plus size={18} /> Etage anlegen
                </Button>
              </div>
            </div>
          )}
        </div>

        <aside
          className={
            inspectorOpen
              ? `overflow-auto border-line bg-surface ${selectedItems.length ? "max-h-[46%] border-t lg:max-h-none lg:w-64 lg:shrink-0 lg:border-t-0 lg:border-l" : "hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:border-l"}`
              : "hidden w-12 shrink-0 flex-col items-center border-l border-line bg-surface lg:flex"
          }
        >
          {inspectorOpen ? (
            <>
              <div className="flex h-12 items-center justify-between border-b border-line px-3">
                <span className="text-sm font-medium">Details</span>
                <Button
                  size="icon"
                  variant="ghost"
                  aria-label="Details einklappen"
                  onClick={() => setInspectorOpen(false)}
                >
                  <PanelRightClose size={18} />
                </Button>
              </div>
              {floor && (
                <Inspector
                  floor={floor}
                  items={selectedItems}
                  onChange={(id, recipe) => updateItem(id, recipe)}
                  onDelete={() => removeIds(selected)}
                  onDuplicate={() => duplicateIds(selected)}
                  onAlign={align}
                />
              )}
            </>
          ) : (
            <Button
              size="icon"
              variant="ghost"
              aria-label="Details ausklappen"
              className="mt-1"
              onClick={() => setInspectorOpen(true)}
            >
              <PanelRightOpen size={18} />
            </Button>
          )}
        </aside>
      </div>

      <AddFloorDialog
        open={addFloorOpen}
        existing={building.floors.map((entry) => entry.name)}
        onClose={() => setAddFloorOpen(false)}
        onCreate={(name) => {
          const next = { id: uid(), name, items: [] };
          commit((c) =>
            mapBuilding(c, building.id, (b) => ({ ...b, floors: [...b.floors, next] })),
          );
          setFloorId(next.id);
          toast.success("Etage angelegt");
        }}
      />
      <Modal open={confirmDelete} title="Etage löschen?" onClose={() => setConfirmDelete(false)}>
        <p className="text-sm text-muted">
          Tische, Räume und Zuordnungen dieser Etage werden entfernt.
        </p>
        <div className="mt-4 flex justify-end gap-2">
          <Button onClick={() => setConfirmDelete(false)}>Abbrechen</Button>
          <Button
            variant="primary"
            onClick={() => {
              if (!floor) return;
              const remaining = building.floors.filter((entry) => entry.id !== floor.id);
              commit((c) => mapBuilding(c, building.id, (b) => ({ ...b, floors: remaining })));
              setFloorId(remaining[0]?.id ?? null);
              setConfirmDelete(false);
              toast.success("Etage gelöscht");
            }}
          >
            Löschen
          </Button>
        </div>
      </Modal>
    </div>
  );
}

function toggleId(ids: string[], id: string) {
  return ids.includes(id) ? ids.filter((row) => row !== id) : [...ids, id];
}

function ToolButton({
  active,
  label,
  onClick,
  children,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`btn inline-flex h-11 shrink-0 items-center gap-1 rounded-sm px-2.5 text-sm font-medium ${
        active ? "bg-accent text-accent-ink" : "border border-line bg-surface text-ink"
      }`}
    >
      {children}
      <span>{label}</span>
    </button>
  );
}

function PlanItem({
  item,
  selected,
  zoom,
  onPointerDown,
  onClick,
  onResize,
}: {
  item: Item;
  selected: boolean;
  zoom: number;
  onPointerDown: (event: ReactPointerEvent<HTMLElement>) => void;
  onClick: (event: ReactMouseEvent<HTMLElement>) => void;
  onResize: (event: ReactPointerEvent<HTMLElement>) => void;
}) {
  const scale = Math.min(1.7, Math.max(0.85, 1 / (zoom || 1)));
  const zone = item.kind === "zone";
  return (
    <div
      data-item={zone && !selected ? undefined : ""}
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      aria-label={item.person?.name ? `${item.name}, ${item.person.name}` : item.name}
      onPointerDown={zone && !selected ? undefined : onPointerDown}
      onClick={onClick}
      className={`absolute ${zone ? (selected ? "z-10 border border-dashed border-accent bg-ink/5" : "pointer-events-none z-0 border border-dashed border-ink/20 bg-ink/5") : selected ? "z-30 border-2 border-accent bg-surface" : item.kind === "room" ? "z-20 border-2 border-ink bg-bg" : "z-20 border-2 border-ink bg-surface"}`}
      style={{ left: `${item.x}%`, top: `${item.y}%`, width: `${item.w}%`, height: `${item.h}%` }}
    >
      {zone ? (
        <button
          type="button"
          data-item
          className="pointer-events-auto absolute top-1 left-1 rounded-sm bg-surface px-1.5 py-0.5 text-xs font-medium"
          style={{ transform: `scale(${scale})`, transformOrigin: "top left" }}
          onPointerDown={onPointerDown}
          onClick={onClick}
        >
          {item.name}
        </button>
      ) : (
        <div
          className="flex h-full flex-col items-center justify-center text-center"
          style={{ transform: `scale(${scale})` }}
        >
          {item.person?.name ? (
            <span className="grid h-6 min-w-6 place-items-center rounded-sm bg-ink px-1 text-xs font-medium text-rail-fg">
              {initials(item.person.name)}
            </span>
          ) : (
            <span className="text-xs text-muted">
              {item.kind === "room" ? "Raum" : item.mode === "shared" ? "Flex" : "Frei"}
            </span>
          )}
          <span className="max-w-[90%] truncate text-xs font-medium">
            {item.person?.name ? item.person.name.split(" ").slice(-1)[0] : item.name}
          </span>
        </div>
      )}
      {selected && !zone && (
        <button
          type="button"
          data-ui
          aria-label="Größe ändern"
          className="absolute -right-1 -bottom-1 z-30 h-6 w-6 rounded-sm border-2 border-surface bg-accent"
          onPointerDown={onResize}
          onClick={(event) => event.stopPropagation()}
        />
      )}
      {selected && zone && (
        <button
          type="button"
          data-ui
          aria-label="Bereich skalieren"
          className="pointer-events-auto absolute -right-1 -bottom-1 z-30 h-6 w-6 rounded-sm border-2 border-surface bg-accent"
          onPointerDown={onResize}
          onClick={(event) => event.stopPropagation()}
        />
      )}
    </div>
  );
}

function Inspector({
  floor,
  items,
  onChange,
  onDelete,
  onDuplicate,
  onAlign,
}: {
  floor: Floor;
  items: Item[];
  onChange: (id: string, recipe: (item: Item) => Item) => void;
  onDelete: () => void;
  onDuplicate: () => void;
  onAlign: (mode: AlignMode) => void;
}) {
  const desks = floor.items.filter((item) => item.kind === "desk");
  const taken = desks.filter((item) => item.person?.name).length;
  if (items.length !== 1) {
    return (
      <div className="grid gap-3 p-4">
        <div>
          <h3 className="font-semibold">
            {items.length ? `${items.length} ausgewählt` : floor.name}
          </h3>
          <p className="text-sm text-muted">
            {desks.length} Tische · {taken} belegt ·{" "}
            {floor.items.filter((item) => item.kind === "room").length} Räume
          </p>
        </div>
        {items.length > 1 && (
          <div className="flex flex-wrap gap-1">
            <Button onClick={() => onAlign("left")}>
              <AlignLeft size={16} /> Links
            </Button>
            <Button onClick={() => onAlign("top")}>
              <AlignStartVertical size={16} /> Oben
            </Button>
            <Button onClick={onDuplicate}>
              <Copy size={16} /> Kopieren
            </Button>
            <Button variant="danger" onClick={onDelete}>
              <Trash2 size={16} /> Löschen
            </Button>
          </div>
        )}
        {!items.length && (
          <p className="text-sm text-muted">
            Tisch, Raum oder Bereich wählen und auf den Plan tippen. Auf dem Handy zuerst antippen,
            dann ziehen. Umschalt und Ziehen markiert mehrere.
          </p>
        )}
      </div>
    );
  }
  const item = items[0];
  return (
    <ItemForm
      key={item.id}
      item={item}
      onChange={(recipe) => onChange(item.id, recipe)}
      onDelete={onDelete}
      onDuplicate={onDuplicate}
    />
  );
}

function ItemForm({
  item,
  onChange,
  onDelete,
  onDuplicate,
}: {
  item: Item;
  onChange: (recipe: (item: Item) => Item) => void;
  onDelete: () => void;
  onDuplicate: () => void;
}) {
  const [name, setName] = useState(item.name);
  const [who, setWho] = useState(item.person ?? emptyPerson());
  const [personOpen, setPersonOpen] = useState(Boolean(item.person));
  const kindLabel = item.kind === "desk" ? "Tisch" : item.kind === "room" ? "Raum" : "Bereich";

  return (
    <form
      className="grid gap-3 p-4"
      onSubmit={(event) => {
        event.preventDefault();
        onChange((current) => ({ ...current, name: name.trim() || current.name }));
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-semibold">{kindLabel}</h3>
        <span className="text-xs text-muted">{item.rotation ? `${item.rotation}°` : "0°"}</span>
      </div>
      <Field
        label="Name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        onBlur={() => onChange((current) => ({ ...current, name: name.trim() || current.name }))}
      />
      {item.kind === "desk" && (
        <label className="text-sm">
          <span className="mb-1 block text-xs font-medium text-muted">Platzart</span>
          <select
            value={item.mode}
            className="h-11 w-full rounded-sm border border-line bg-surface px-3 text-sm"
            onChange={(event) =>
              onChange((current) => ({
                ...current,
                mode: event.target.value === "shared" ? "shared" : "fixed",
              }))
            }
          >
            <option value="fixed">Festplatz</option>
            <option value="shared">Flexplatz</option>
          </select>
        </label>
      )}
      {item.kind === "room" && (
        <Field
          label="Plätze"
          type="number"
          min={1}
          max={40}
          defaultValue={item.capacity ?? 6}
          onBlur={(event) => {
            const capacity = clamp(Number(event.target.value) || 1, 1, 40);
            onChange((current) => ({ ...current, capacity }));
          }}
        />
      )}
      {item.kind !== "zone" && (
        <fieldset className="grid gap-2">
          <legend className="text-xs font-medium text-muted">
            {item.kind === "room" ? "Verantwortlich" : "Mitarbeiter"}
          </legend>
          {!personOpen ? (
            <Button
              onClick={() => {
                setWho(emptyPerson());
                setPersonOpen(true);
              }}
            >
              <UserPlus size={16} /> Person hinzufügen
            </Button>
          ) : (
            <>
              <Field
                label="Name"
                value={who.name}
                onChange={(event) => setWho({ ...who, name: event.target.value })}
                onBlur={() => onChange((current) => ({ ...current, person: cleanPerson(who) }))}
              />
              <Field
                label="E-Mail"
                value={who.email}
                inputMode="email"
                onChange={(event) => setWho({ ...who, email: event.target.value })}
                onBlur={() => onChange((current) => ({ ...current, person: cleanPerson(who) }))}
              />
              <Field
                label="Telefon"
                value={who.phone}
                inputMode="tel"
                onChange={(event) => setWho({ ...who, phone: event.target.value })}
                onBlur={() => onChange((current) => ({ ...current, person: cleanPerson(who) }))}
              />
              <Field
                label="Team"
                value={who.team}
                onChange={(event) => setWho({ ...who, team: event.target.value })}
                onBlur={() => onChange((current) => ({ ...current, person: cleanPerson(who) }))}
              />
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="primary"
                  onClick={() => {
                    const person = cleanPerson(who);
                    if (!person) {
                      toast.error("Bitte mindestens ein Personenfeld ausfüllen");
                      return;
                    }
                    onChange((current) => ({ ...current, person }));
                    setPersonOpen(false);
                    toast.success("Person gespeichert");
                  }}
                >
                  Person speichern
                </Button>
                {item.person ? (
                  <Button
                    variant="danger"
                    onClick={() => {
                      setWho(emptyPerson());
                      setPersonOpen(false);
                      onChange((current) => ({ ...current, person: null }));
                      toast.success("Person entfernt");
                    }}
                  >
                    <UserMinus size={16} /> Person löschen
                  </Button>
                ) : (
                  <Button onClick={() => setPersonOpen(false)}>Abbrechen</Button>
                )}
              </div>
            </>
          )}
        </fieldset>
      )}
      <div className="flex flex-wrap gap-1">
        <Button
          size="icon"
          aria-label="Nach links drehen"
          onClick={() => onChange((current) => rotated(current, -1))}
        >
          <RotateCcw size={16} />
        </Button>
        <Button
          size="icon"
          aria-label="Nach rechts drehen"
          onClick={() => onChange((current) => rotated(current, 1))}
        >
          <RotateCw size={16} />
        </Button>
        <Button
          size="icon"
          aria-label="Kleiner"
          onClick={() =>
            onChange((current) => {
              const w = clamp(current.w * 0.85, 4, 80);
              const h = clamp(current.h * 0.85, 4, 80);
              return { ...current, w, h };
            })
          }
        >
          <ZoomOut size={16} />
        </Button>
        <Button
          size="icon"
          aria-label="Größer"
          onClick={() =>
            onChange((current) => {
              const w = clamp(current.w * 1.15, 4, 100 - current.x);
              const h = clamp(current.h * 1.15, 4, 100 - current.y);
              return { ...current, w, h };
            })
          }
        >
          <ZoomIn size={16} />
        </Button>
        <Button onClick={onDuplicate}>
          <Copy size={16} /> Kopie
        </Button>
        <Button variant="danger" onClick={onDelete}>
          <Trash2 size={16} /> Löschen
        </Button>
      </div>
    </form>
  );
}

function AddFloorDialog({
  open,
  existing,
  onClose,
  onCreate,
}: {
  open: boolean;
  existing: string[];
  onClose: () => void;
  onCreate: (name: string) => void;
}) {
  const suggestion = FLOOR_NAMES.find((name) => !existing.includes(name)) ?? "Neue Etage";
  const [name, setName] = useState(suggestion);
  useEffect(() => {
    if (!open) return;
    setName(FLOOR_NAMES.find((entry) => !existing.includes(entry)) ?? "Neue Etage");
  }, [open]);
  return (
    <Modal open={open} title="Etage hinzufügen" onClose={onClose}>
      <form
        className="grid gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          const clean = name.trim();
          if (!clean) return;
          onCreate(clean);
          onClose();
        }}
      >
        <Field
          label="Name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          autoFocus
        />
        <div className="flex flex-wrap gap-2">
          {FLOOR_NAMES.map((entry) => (
            <button
              key={entry}
              type="button"
              className="h-9 rounded-sm border border-line bg-bg px-2 text-sm"
              onClick={() => setName(entry)}
            >
              {entry}
            </button>
          ))}
        </div>
        <div className="flex justify-end gap-2">
          <Button type="button" onClick={onClose}>
            Abbrechen
          </Button>
          <Button type="submit" variant="primary">
            Anlegen
          </Button>
        </div>
      </form>
    </Modal>
  );
}
