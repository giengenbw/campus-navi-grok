import { useMemo, useState } from "react";
import { LocateFixed, Search, Users } from "lucide-react";
import { initials, listDesks, listPeople } from "@/lib/campus";
import { useCampus } from "@/components/campus/store";

export function PeopleDirectory() {
  const { campus, openBuilding } = useCampus();
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<"people" | "free">("people");
  const q = query.trim().toLowerCase();
  const people = useMemo(() => listPeople(campus), [campus]);
  const desks = useMemo(() => listDesks(campus), [campus]);
  const filteredPeople = people.filter((row) =>
    `${row.person.name} ${row.person.email} ${row.person.phone} ${row.person.team} ${row.building.code} ${row.floor.name} ${row.item.name}`
      .toLowerCase()
      .includes(q),
  );
  const free = desks.filter((row) => !row.item.person?.name);
  const filteredFree = free.filter((row) =>
    `${row.building.code} ${row.building.name} ${row.floor.name} ${row.item.name} ${row.item.mode}`
      .toLowerCase()
      .includes(q),
  );

  return (
    <div className="h-full overflow-auto bg-bg">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-5 px-4 py-5 md:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
              Standortverwaltung
            </p>
            <h2 className="mt-1 text-xl font-semibold tracking-tight">Personen & Arbeitsplätze</h2>
            <p className="mt-1 text-sm text-muted">
              Mitarbeiter direkt auf ihrem Standortplan öffnen.
            </p>
          </div>
          <div className="flex gap-2">
            <Summary label="Zugeordnet" value={people.length} />
            <Summary label="Freie Plätze" value={free.length} />
          </div>
        </div>
        <label className="relative block">
          <Search size={17} className="absolute top-3.5 left-3 text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Name, Telefon, Team oder Gebäude suchen"
            className="h-12 w-full rounded-lg border border-line bg-surface pr-3 pl-10 text-sm shadow-control"
            aria-label="Mitarbeiter filtern"
          />
        </label>
        <div className="grid grid-cols-2 gap-1 rounded-lg border border-line bg-surface p-1 shadow-control md:w-fit">
          <button
            type="button"
            className={`h-10 rounded-md px-4 text-sm font-medium ${tab === "people" ? "bg-accent-soft text-accent" : "text-muted hover:bg-bg"}`}
            onClick={() => setTab("people")}
          >
            Personen <span className="ml-1 tabular-nums">{filteredPeople.length}</span>
          </button>
          <button
            type="button"
            className={`h-10 rounded-md px-4 text-sm font-medium ${tab === "free" ? "bg-accent-soft text-accent" : "text-muted hover:bg-bg"}`}
            onClick={() => setTab("free")}
          >
            Freie Plätze <span className="ml-1 tabular-nums">{filteredFree.length}</span>
          </button>
        </div>
        {tab === "people" ? (
          <ul className="grid gap-3 md:grid-cols-2">
            {filteredPeople.map((row) => (
              <li key={row.item.id}>
                <button
                  type="button"
                  onClick={() => openBuilding(row.building.id, row.floor.id, row.item.id)}
                  className="group flex min-h-20 w-full items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-left shadow-control transition-colors hover:border-accent/40 hover:bg-white"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-sm font-semibold text-accent">
                    {initials(row.person.name)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">{row.person.name}</span>
                    <span className="block truncate text-sm text-muted">
                      {row.building.code}
                      {row.building.name ? ` ${row.building.name}` : ""} · {row.floor.name} ·{" "}
                      {row.item.name}
                    </span>
                  </span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-muted transition-colors group-hover:bg-accent-soft group-hover:text-accent">
                    <LocateFixed size={17} />
                  </span>
                </button>
              </li>
            ))}
            {!filteredPeople.length && <Empty text="Niemand gefunden." />}
          </ul>
        ) : (
          <ul className="grid gap-3 md:grid-cols-2">
            {filteredFree.map((row) => (
              <li key={row.item.id}>
                <button
                  type="button"
                  onClick={() => openBuilding(row.building.id, row.floor.id, row.item.id)}
                  className="group flex min-h-20 w-full items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-left shadow-control transition-colors hover:border-accent/40 hover:bg-white"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ok-soft text-ok">
                    <Users size={18} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium">
                      {row.building.code} · {row.item.name}
                    </span>
                    <span className="block text-sm text-muted">
                      {row.floor.name} · {row.item.mode === "shared" ? "Flexplatz" : "Festplatz"}
                    </span>
                  </span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-muted transition-colors group-hover:bg-accent-soft group-hover:text-accent">
                    <LocateFixed size={17} />
                  </span>
                </button>
              </li>
            ))}
            {!filteredFree.length && <Empty text="Keine freien Tische." />}
          </ul>
        )}
      </div>
    </div>
  );
}

function Empty({ text }: { text: string }) {
  return (
    <li className="col-span-full rounded-xl border border-dashed border-line-strong bg-surface px-4 py-12 text-center text-sm text-muted">
      {text}
    </li>
  );
}

function Summary({ label, value }: { label: string; value: number }) {
  return (
    <div className="min-w-28 rounded-lg border border-line bg-surface px-3 py-2 shadow-control">
      <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">{label}</p>
      <p className="mt-0.5 text-lg font-semibold tabular-nums">{value}</p>
    </div>
  );
}
