import { useMemo, useState } from "react";
import { LocateFixed } from "lucide-react";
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
    `${row.building.code} ${row.building.name} ${row.floor.name} ${row.item.name} ${row.item.mode}`.toLowerCase().includes(q),
  );

  return (
    <div className="h-full overflow-auto">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-4 py-4">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">Mitarbeiter</h2>
          <p className="text-sm text-muted">
            {people.length} zugeordnet · {free.length} freie Tische
          </p>
        </div>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Name, Telefon, Gebäude"
          className="h-11 w-full rounded-sm border border-line bg-surface px-3 text-sm"
          aria-label="Mitarbeiter filtern"
        />
        <div className="grid grid-cols-2 gap-1 rounded-md bg-ink/5 p-1">
          <button
            type="button"
            className={`h-10 rounded-sm text-sm font-medium ${tab === "people" ? "bg-surface text-ink" : "text-muted"}`}
            onClick={() => setTab("people")}
          >
            Personen
          </button>
          <button
            type="button"
            className={`h-10 rounded-sm text-sm font-medium ${tab === "free" ? "bg-surface text-ink" : "text-muted"}`}
            onClick={() => setTab("free")}
          >
            Freie Plätze
          </button>
        </div>
        {tab === "people" ? (
          <ul className="grid gap-2">
            {filteredPeople.map((row) => (
              <li key={row.item.id}>
                <button
                  type="button"
                  onClick={() => openBuilding(row.building.id, row.floor.id, row.item.id)}
                  className="flex min-h-14 w-full items-center gap-3 rounded-md border border-line bg-surface px-3 py-2 text-left"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-sm bg-ink text-sm font-medium text-rail-fg">
                    {initials(row.person.name)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">{row.person.name}</span>
                    <span className="block truncate text-sm text-muted">
                      {row.building.code}
                      {row.building.name ? ` ${row.building.name}` : ""} · {row.floor.name} · {row.item.name}
                    </span>
                  </span>
                  <LocateFixed size={18} className="shrink-0 text-muted" />
                </button>
              </li>
            ))}
            {!filteredPeople.length && <Empty text="Niemand gefunden." />}
          </ul>
        ) : (
          <ul className="grid gap-2">
            {filteredFree.map((row) => (
              <li key={row.item.id}>
                <button
                  type="button"
                  onClick={() => openBuilding(row.building.id, row.floor.id, row.item.id)}
                  className="flex min-h-14 w-full items-center gap-3 rounded-md border border-line bg-surface px-3 py-2 text-left"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium">
                      {row.building.code} · {row.item.name}
                    </span>
                    <span className="block text-sm text-muted">
                      {row.floor.name} · {row.item.mode === "shared" ? "Flexplatz" : "Festplatz"}
                    </span>
                  </span>
                  <LocateFixed size={18} className="shrink-0 text-muted" />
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
  return <p className="py-8 text-center text-sm text-muted">{text}</p>;
}
