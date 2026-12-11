import { useRef, useState } from "react";
import { Building2, MapPin, Plus, Trash2, ZoomIn, ZoomOut } from "lucide-react";
import { toast } from "sonner";
import { campusStats, clamp, snapValue, uid, type Building } from "@/lib/campus";
import { useCampus } from "@/components/campus/store";
import { Button, Field, Modal } from "@/components/campus/ui";
import { bindDrag, Viewport, type ViewportHandle } from "@/components/campus/viewport";

const WORLD_W = 1200;
const WORLD_H = 800;

export function SiteMap() {
  const { campus, commit, patch, beginGesture, endGesture, openBuilding } = useCampus();
  const [edit, setEdit] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [zoomLabel, setZoomLabel] = useState(100);
  const viewRef = useRef<ViewportHandle>(null);
  const movedRef = useRef(false);
  const stats = campusStats(campus);
  const selected = campus.buildings.find((b) => b.id === selectedId) ?? null;

  const addBuilding = (code: string, name: string) => {
    const clean = code.trim();
    if (!/^[A-Za-z0-9.]{1,8}$/.test(clean)) {
      toast.error("Kürzel: 1–8 Zeichen, Buchstaben, Zahlen oder Punkt");
      return false;
    }
    if (campus.buildings.some((b) => b.code.toLowerCase() === clean.toLowerCase())) {
      toast.error("Dieses Kürzel gibt es schon");
      return false;
    }
    const building: Building = {
      id: uid(),
      code: clean.toUpperCase(),
      name: name.trim(),
      x: 8,
      y: 8,
      w: 12,
      h: 8,
      floors: [],
    };
    commit((c) => ({ ...c, buildings: [...c.buildings, building] }));
    setEdit(true);
    setSelectedId(building.id);
    toast.success(`${building.code} angelegt — auf dem Plan platzieren`);
    return true;
  };

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface px-5 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
            <MapPin size={20} />
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
              Standortverwaltung
            </p>
            <h2 className="truncate text-lg font-semibold tracking-tight">Werk Giengen</h2>
          </div>
          <div className="ml-2 hidden h-8 w-px bg-line md:block" />
          <p className="hidden text-sm text-muted md:block">
            {stats.buildings} Gebäude <span className="mx-1 text-line-strong">·</span>{" "}
            {stats.floors} Etagen
            <span className="mx-1 text-line-strong">·</span> {stats.occupancy}% belegt
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={edit ? "primary" : "line"}
            onClick={() => {
              setEdit((v) => !v);
              setSelectedId(null);
            }}
            aria-pressed={edit}
          >
            {edit ? "Fertig" : "Anordnen"}
          </Button>
          <Button variant="primary" onClick={() => setAddOpen(true)}>
            <Plus size={18} />
            <span className="hidden sm:inline">Gebäude</span>
          </Button>
        </div>
      </div>
      {edit && (
        <p className="border-b border-line bg-accent-soft px-4 py-2 text-sm text-ink">
          Gebäude ziehen und an der Ecke skalieren. Antippen wählt aus, Öffnen geht in die Etagen.
        </p>
      )}
      <div className="relative min-h-0 flex-1">
        <Viewport
          ref={viewRef}
          worldW={WORLD_W}
          worldH={WORLD_H}
          fitKey="site"
          worldClassName="site-world"
          className="h-full w-full"
          onZoom={(z) => setZoomLabel(Math.round(z * 100))}
          onTap={() => {
            if (edit) setSelectedId(null);
          }}
        >
          <div className="pointer-events-none absolute top-4 left-4 rounded-xl border border-line bg-surface/95 px-3 py-2.5 shadow-control backdrop-blur-sm">
            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
              <MapPin size={14} className="text-accent" /> Standortplan
            </div>
            <p className="mt-1 text-sm font-semibold text-ink">
              {selected
                ? `${selected.code}${selected.name ? ` · ${selected.name}` : ""}`
                : "Gebäude auswählen"}
            </p>
            <p className="text-xs text-muted">{stats.buildings} Gebäude · Schematische Ansicht</p>
          </div>
          {campus.buildings.map((building) => {
            const active = selectedId === building.id;
            const livedIn = building.floors.length > 0;
            return (
              <div
                key={building.id}
                data-item
                role="button"
                tabIndex={0}
                aria-label={`Gebäude ${building.code}${building.name ? ` ${building.name}` : ""}`}
                className={`absolute flex items-center justify-center map-building ${active ? "is-active" : ""} ${livedIn ? "is-ready" : ""} ${edit ? "cursor-grab active:cursor-grabbing" : ""}`}
                style={{
                  left: `${building.x}%`,
                  top: `${building.y}%`,
                  width: `${building.w}%`,
                  height: `${building.h}%`,
                }}
                onPointerDown={
                  edit
                    ? (event) => {
                        const start = { x: building.x, y: building.y };
                        bindDrag(event, {
                          onStart: beginGesture,
                          onMove: (dx, dy) => {
                            patch((c) => ({
                              ...c,
                              buildings: c.buildings.map((b) =>
                                b.id === building.id
                                  ? {
                                      ...b,
                                      x: clamp(snapValue(start.x + dx, true), 0, 100 - b.w),
                                      y: clamp(snapValue(start.y + dy, true), 0, 100 - b.h),
                                    }
                                  : b,
                              ),
                            }));
                          },
                          onEnd: (moved) => {
                            movedRef.current = moved;
                            endGesture();
                          },
                        });
                      }
                    : undefined
                }
                onClick={() => {
                  if (movedRef.current) {
                    movedRef.current = false;
                    return;
                  }
                  if (edit) setSelectedId(building.id);
                  else openBuilding(building.id);
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter") openBuilding(building.id);
                }}
              >
                <span
                  className={`map-building-label pointer-events-none ${active ? "is-active" : ""}`}
                >
                  <i className={`map-building-dot ${livedIn ? "is-ready" : ""}`} />
                  <span>{building.code}</span>
                  {building.name && building.w >= 10 && (
                    <span className="max-w-24 truncate font-medium text-muted">
                      {building.name}
                    </span>
                  )}
                </span>
                {active && edit && (
                  <button
                    type="button"
                    data-ui
                    aria-label={`${building.code} skalieren`}
                    className="absolute -right-1 -bottom-1 z-30 h-6 w-6 rounded-sm border-2 border-surface bg-accent"
                    onPointerDown={(event) => {
                      const start = { w: building.w, h: building.h };
                      bindDrag(event, {
                        onStart: beginGesture,
                        onMove: (dx, dy) => {
                          patch((c) => ({
                            ...c,
                            buildings: c.buildings.map((b) =>
                              b.id === building.id
                                ? {
                                    ...b,
                                    w: clamp(snapValue(start.w + dx, true), 2, 100 - b.x),
                                    h: clamp(snapValue(start.h + dy, true), 2, 100 - b.y),
                                  }
                                : b,
                            ),
                          }));
                        },
                        onEnd: () => endGesture(),
                      });
                    }}
                    onClick={(event) => event.stopPropagation()}
                  />
                )}
              </div>
            );
          })}
        </Viewport>
        <div className="pointer-events-none absolute inset-0">
          <div className="pointer-events-auto absolute top-4 right-4 flex gap-1 rounded-xl border border-line bg-surface/95 p-1 shadow-control backdrop-blur-sm">
            <Button
              size="icon"
              aria-label="Verkleinern"
              onClick={() => viewRef.current?.zoomBy(0.85)}
            >
              <ZoomOut size={17} />
            </Button>
            <Button
              className="min-w-16 tabular-nums"
              aria-label="Ansicht einpassen"
              onClick={() => viewRef.current?.fit()}
            >
              {zoomLabel}%
            </Button>
            <Button
              size="icon"
              aria-label="Vergrößern"
              onClick={() => viewRef.current?.zoomBy(1.18)}
            >
              <ZoomIn size={17} />
            </Button>
          </div>
          <div className="pointer-events-none absolute bottom-4 left-4 hidden items-center gap-3 rounded-lg border border-line bg-surface/95 px-3 py-2 text-xs text-muted shadow-control backdrop-blur-sm md:flex">
            <span className="inline-flex items-center gap-1">
              <i className="inline-block h-2.5 w-2.5 rounded-sm border border-ok bg-ok-soft" />{" "}
              Etage vorhanden
            </span>
            <span className="h-3 w-px bg-line" />
            <span>Ziehen zum Verschieben · Scrollen zum Zoomen</span>
          </div>
        </div>
      </div>
      {edit && selected && (
        <BuildingEditor
          key={selected.id}
          building={selected}
          onOpen={() => openBuilding(selected.id)}
          onDelete={() => {
            commit((c) => ({ ...c, buildings: c.buildings.filter((b) => b.id !== selected.id) }));
            setSelectedId(null);
            toast.success(`${selected.code} entfernt`);
          }}
        />
      )}
      <AddBuildingDialog open={addOpen} onClose={() => setAddOpen(false)} onCreate={addBuilding} />
    </div>
  );
}

function BuildingEditor({
  building,
  onOpen,
  onDelete,
}: {
  building: Building;
  onOpen: () => void;
  onDelete: () => void;
}) {
  const { commit, campus } = useCampus();
  const [code, setCode] = useState(building.code);
  const [name, setName] = useState(building.name);
  const [ask, setAsk] = useState(false);

  const save = () => {
    const clean = code.trim();
    if (!/^[A-Za-z0-9.]{1,8}$/.test(clean)) {
      toast.error("Kürzel ungültig");
      setCode(building.code);
      return;
    }
    const clash = campus.buildings.some(
      (b) => b.id !== building.id && b.code.toLowerCase() === clean.toLowerCase(),
    );
    if (clash) {
      toast.error("Dieses Kürzel gibt es schon");
      setCode(building.code);
      return;
    }
    commit((c) => ({
      ...c,
      buildings: c.buildings.map((b) =>
        b.id === building.id ? { ...b, code: clean.toUpperCase(), name: name.trim() } : b,
      ),
    }));
  };

  return (
    <div className="flex flex-wrap items-end gap-2 border-t border-line bg-surface px-3 py-3">
      <label className="text-sm">
        <span className="mb-1 block text-xs font-medium text-muted">Kürzel</span>
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onBlur={save}
          className="h-11 w-24 rounded-sm border border-line bg-surface px-3 text-sm"
        />
      </label>
      <label className="min-w-40 flex-1 text-sm">
        <span className="mb-1 block text-xs font-medium text-muted">Bezeichnung</span>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          onBlur={save}
          placeholder="z. B. Einkauf"
          className="h-11 w-full rounded-sm border border-line bg-surface px-3 text-sm"
        />
      </label>
      <Button variant="primary" onClick={onOpen}>
        <Building2 size={18} />
        Öffnen
      </Button>
      <Button variant="danger" aria-label="Gebäude löschen" onClick={() => setAsk(true)}>
        <Trash2 size={18} />
      </Button>
      <Modal open={ask} title={`${building.code} löschen?`} onClose={() => setAsk(false)}>
        <p className="text-sm text-muted">
          Alle Etagen, Tische und Zuordnungen in diesem Gebäude gehen verloren.
        </p>
        <div className="mt-4 flex justify-end gap-2">
          <Button onClick={() => setAsk(false)}>Abbrechen</Button>
          <Button
            variant="primary"
            onClick={() => {
              setAsk(false);
              onDelete();
            }}
          >
            Löschen
          </Button>
        </div>
      </Modal>
    </div>
  );
}

function AddBuildingDialog({
  open,
  onClose,
  onCreate,
}: {
  open: boolean;
  onClose: () => void;
  onCreate: (code: string, name: string) => boolean;
}) {
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  return (
    <Modal
      open={open}
      title="Gebäude hinzufügen"
      onClose={() => {
        setCode("");
        setName("");
        onClose();
      }}
    >
      <form
        className="grid gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          if (onCreate(code, name)) {
            setCode("");
            setName("");
            onClose();
          }
        }}
      >
        <Field
          label="Kürzel"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="G6"
          autoFocus
        />
        <Field
          label="Bezeichnung"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Optional, z. B. Lager"
        />
        <div className="mt-1 flex justify-end gap-2">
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
