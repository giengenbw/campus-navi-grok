import { useEffect, useRef, useState, type ReactNode } from "react";
import { Download, Map, Search, Upload, Users, X } from "lucide-react";
import logo from "../../../assets/logo.png";
import { Toaster, toast } from "sonner";
import { campusStats, isCampus, searchCampus, seedCampus } from "@/lib/campus";
import { CampusProvider, useCampus } from "@/components/campus/store";
import { SiteMap } from "@/components/campus/site-map";
import { Studio } from "@/components/campus/studio";
import { PeopleDirectory } from "@/components/campus/people";
import { Button, Modal } from "@/components/campus/ui";
import { createCampusHtml } from "@/lib/campus-html-export";

export function CampusApp() {
  return (
    <CampusProvider>
      <Toaster theme="light" position="bottom-center" />
      <Shell />
    </CampusProvider>
  );
}

function Shell() {
  const {
    campus,
    view,
    setView,
    buildingId,
    closeBuilding,
    openBuilding,
    replaceCampus,
    storageBlocked,
  } = useCampus();
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const menuRef = useRef<HTMLDetailsElement>(null);
  const stats = campusStats(campus);
  const hits = searchCampus(campus, query);
  const building = campus.buildings.find((entry) => entry.id === buildingId) ?? null;
  const showSearch = searchOpen || query.length > 0;

  useEffect(() => {
    if (!storageBlocked) return;
    toast.error(
      "Speichern ist blockiert. Bitte die Offline-App erneut exportieren, bevor Sie die Datei schließen.",
    );
  }, [storageBlocked]);

  const go = (hit: (typeof hits)[number]) => {
    if (hit.type === "building") openBuilding(hit.building.id);
    if (hit.type === "floor") openBuilding(hit.building.id, hit.floor.id);
    if (hit.type === "item") openBuilding(hit.building.id, hit.floor.id, hit.item.id);
    setQuery("");
    setSearchOpen(false);
  };

  // Keep the editable JSON backup and shareable standalone HTML report distinct.
  const downloadExport = (content: string, type: string, filename: string) => {
    const url = URL.createObjectURL(new Blob([content], { type }));
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    menuRef.current?.removeAttribute("open");
  };
  const exportJson = () =>
    downloadExport(JSON.stringify(campus, null, 2), "application/json", "ziegler-campus.json");
  const exportHtml = () =>
    downloadExport(createCampusHtml(campus), "text/html;charset=utf-8", "ziegler-campus.html");
  const exportOfflineApp = async () => {
    menuRef.current?.removeAttribute("open");
    try {
      let template: string;
      if (window.location.protocol === "file:") {
        template = document.documentElement.outerHTML;
      } else {
        const response = await fetch("/ziegler-campus-offline.html");
        if (!response.ok) throw new Error("Offline-Vorlage konnte nicht geladen werden");
        template = await response.text();
      }
      const marker = /<script id="campus-bootstrap">[\s\S]*?<\/script>/;
      const payload = JSON.stringify(campus).replace(/</g, "\\u003c");
      if (!marker.test(template)) throw new Error("Startdatenfeld in Offline-Vorlage fehlt");
      const exportId = crypto.randomUUID();
      const page = template.replace(
        marker,
        `<script id="campus-bootstrap">window.__CAMPUS_BOOTSTRAP__ = ${payload};window.__CAMPUS_EXPORT_ID__ = ${JSON.stringify(exportId)};</script>`,
      );
      const file = /^<!doctype/i.test(page) ? page : `<!doctype html>\n${page}`;
      downloadExport(file, "text/html;charset=utf-8", "ziegler-campus-offline.html");
      toast.success("Offline-App gespeichert. Änderungen bleiben auf diesem Computer erhalten.");
    } catch (error) {
      console.error("[campus-export] offline app export failed", error);
      toast.error("Offline-App konnte nicht exportiert werden");
    }
  };
  const title = building
    ? `${building.code}${building.name ? ` · ${building.name}` : ""}`
    : view === "people"
      ? "Mitarbeiter"
      : "Lageplan";

  return (
    <div className="safe-b flex h-dvh flex-col bg-bg text-ink">
      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-60 shrink-0 flex-col border-r border-white/5 bg-rail text-rail-fg md:flex">
          <div className="flex items-center gap-3 border-b border-white/10 px-4 py-5">
            <img
              src={logo}
              alt=""
              className="h-11 w-11 rounded-lg object-cover ring-1 ring-white/15"
            />
            <div>
              <div className="text-sm font-semibold tracking-tight">ZIEGLER</div>
              <div className="text-xs text-rail-fg/70">Campus Giengen</div>
            </div>
          </div>
          <nav className="grid gap-1 px-3 py-4">
            <RailButton
              active={!building && view === "map"}
              onClick={() => {
                closeBuilding();
                setView("map");
              }}
            >
              <Map size={18} /> Lageplan
            </RailButton>
            <RailButton
              active={!building && view === "people"}
              onClick={() => {
                closeBuilding();
                setView("people");
              }}
            >
              <Users size={18} /> Personen
            </RailButton>
          </nav>
          <div className="mt-auto mx-3 mb-3 rounded-xl border border-white/10 bg-white/5 px-3 py-3">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-rail-muted">
              Übersicht
            </p>
            <div className="grid gap-3 text-sm">
              <Stat label="Gebäude" value={stats.buildings} />
              <Stat label="Etagen" value={stats.floors} />
              <Stat label="Tische" value={stats.desks} />
              <Stat label="Belegt" value={`${stats.occupancy}%`} />
            </div>
            <p className="mt-3 flex items-center gap-2 border-t border-white/10 pt-3 text-xs text-rail-muted">
              <span
                className={`h-1.5 w-1.5 rounded-full ${storageBlocked ? "bg-amber-400" : "bg-emerald-400"}`}
              />
              {storageBlocked ? "Nicht gespeichert" : "Automatisch gespeichert"}
            </p>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="z-30 border-b border-line bg-surface">
            <div className="flex items-center gap-2 px-3 py-2 md:px-4">
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
                  Albert Ziegler GmbH · Giengen
                </p>
                <h1 className="truncate text-base font-semibold tracking-tight md:text-lg">
                  {title}
                </h1>
              </div>
              <div className="relative hidden w-80 md:block">
                <SearchField query={query} setQuery={setQuery} />
                {query && <HitList hits={hits} onPick={go} />}
              </div>
              <Button
                size="icon"
                className="md:hidden"
                aria-label={showSearch ? "Suche schließen" : "Suchen"}
                onClick={() => {
                  setSearchOpen((open) => !open);
                  if (searchOpen) setQuery("");
                }}
              >
                {showSearch ? <X size={18} /> : <Search size={18} />}
              </Button>
              <details ref={menuRef} className="relative">
                <summary className="flex h-11 items-center rounded-sm border border-line bg-surface px-3 text-sm font-medium">
                  Daten
                </summary>
                <div className="shadow-panel absolute right-0 z-40 mt-1 w-64 rounded-md border border-line bg-surface p-1">
                  <MenuButton onClick={exportOfflineApp}>
                    <Download size={16} /> Komplette Offline-App
                  </MenuButton>
                  <MenuButton onClick={exportHtml}>
                    <Download size={16} /> Export als HTML
                  </MenuButton>
                  <MenuButton onClick={exportJson}>
                    <Download size={16} /> Datensicherung (JSON)
                  </MenuButton>
                  <MenuButton
                    onClick={() => {
                      fileRef.current?.click();
                      menuRef.current?.removeAttribute("open");
                    }}
                  >
                    <Upload size={16} /> Import
                  </MenuButton>
                  <MenuButton
                    onClick={() => {
                      setResetOpen(true);
                      menuRef.current?.removeAttribute("open");
                    }}
                  >
                    Beispiel laden
                  </MenuButton>
                </div>
              </details>
            </div>
            {showSearch && (
              <div className="relative px-3 pb-3 md:hidden">
                <SearchField query={query} setQuery={setQuery} autoFocus />
                {query && <HitList hits={hits} onPick={go} />}
              </div>
            )}
            {!building && (
              <div className="grid grid-cols-2 gap-1 px-3 pb-3 md:hidden">
                <button
                  type="button"
                  className={`h-10 rounded-sm text-sm font-medium ${view === "map" ? "bg-ink text-rail-fg" : "bg-bg text-muted"}`}
                  onClick={() => setView("map")}
                >
                  Lageplan
                </button>
                <button
                  type="button"
                  className={`h-10 rounded-sm text-sm font-medium ${view === "people" ? "bg-ink text-rail-fg" : "bg-bg text-muted"}`}
                  onClick={() => setView("people")}
                >
                  Personen
                </button>
              </div>
            )}
          </header>
          <div className="relative min-h-0 flex-1">
            <div className="absolute inset-0">
              {building ? <Studio /> : view === "people" ? <PeopleDirectory /> : <SiteMap />}
            </div>
          </div>
        </div>
      </div>
      <input
        ref={fileRef}
        type="file"
        accept="application/json,.json"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = "";
          if (!file) return;
          void file.text().then((text) => {
            try {
              const parsed: unknown = JSON.parse(text);
              if (!isCampus(parsed)) {
                toast.error("Diese Datei ist kein Campus-Plan");
                return;
              }
              replaceCampus(parsed);
              toast.success("Plan importiert");
            } catch {
              toast.error("Datei konnte nicht gelesen werden");
            }
          });
        }}
      />
      <Modal open={resetOpen} title="Beispieldaten laden?" onClose={() => setResetOpen(false)}>
        <p className="text-sm text-muted">Der aktuelle Plan auf diesem Gerät wird ersetzt.</p>
        <div className="mt-4 flex justify-end gap-2">
          <Button onClick={() => setResetOpen(false)}>Abbrechen</Button>
          <Button
            variant="primary"
            onClick={() => {
              replaceCampus(seedCampus());
              setResetOpen(false);
              toast.success("Beispielplan geladen");
            }}
          >
            Laden
          </Button>
        </div>
      </Modal>
    </div>
  );
}

function SearchField({
  query,
  setQuery,
  autoFocus,
}: {
  query: string;
  setQuery: (value: string) => void;
  autoFocus?: boolean;
}) {
  return (
    <div className="relative">
      <Search size={16} className="absolute top-3.5 left-3 text-muted" />
      <input
        value={query}
        autoFocus={autoFocus}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Person, Telefon, Gebäude"
        aria-label="Campus durchsuchen"
        className="h-11 w-full rounded-sm border border-line bg-bg pr-3 pl-9 text-sm"
      />
    </div>
  );
}

function HitList({
  hits,
  onPick,
}: {
  hits: ReturnType<typeof searchCampus>;
  onPick: (hit: ReturnType<typeof searchCampus>[number]) => void;
}) {
  return (
    <div
      className="shadow-panel absolute right-0 left-0 z-40 mt-1 max-h-80 overflow-auto rounded-md border border-line bg-surface p-1"
      onMouseDown={(event) => event.preventDefault()}
    >
      {hits.length ? (
        hits.map((hit, index) => (
          <button
            key={index}
            type="button"
            onClick={() => onPick(hit)}
            className="block w-full rounded-sm px-3 py-2 text-left hover:bg-bg"
          >
            <span className="block text-sm font-medium">
              {hit.type === "building" && `Gebäude ${hit.building.code}`}
              {hit.type === "floor" && hit.floor.name}
              {hit.type === "item" && (hit.item.person?.name || hit.item.name)}
            </span>
            <span className="block text-xs text-muted">
              {hit.type === "building" && (hit.building.name || "Lageplan")}
              {hit.type === "floor" && `${hit.building.code} · Etage`}
              {hit.type === "item" && `${hit.building.code} · ${hit.floor.name} · ${hit.item.name}`}
            </span>
          </button>
        ))
      ) : (
        <p className="px-3 py-3 text-sm text-muted">Keine Treffer</p>
      )}
    </div>
  );
}

function RailButton({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex h-11 items-center gap-2 rounded-sm px-3 text-left text-sm font-medium ${
        active
          ? "bg-rail-active text-rail-fg shadow-control"
          : "text-rail-fg/80 hover:bg-white/5 hover:text-rail-fg"
      }`}
    >
      {children}
    </button>
  );
}

function Stat({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="flex items-center justify-between text-rail-fg/80">
      <span>{label}</span>
      <span className="font-medium text-rail-fg tabular-nums">{value}</span>
    </div>
  );
}

function MenuButton({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-11 w-full items-center gap-2 rounded-sm px-2 text-left text-sm"
    >
      {children}
    </button>
  );
}
