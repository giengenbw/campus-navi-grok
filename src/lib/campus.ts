export type ItemKind = "desk" | "room" | "zone";
export type AssignMode = "fixed" | "shared";

export type Person = {
  name: string;
  email: string;
  phone: string;
  team: string;
};

export type Item = {
  id: string;
  kind: ItemKind;
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
  rotation: number;
  mode: AssignMode;
  person: Person | null;
  capacity: number | null;
};

export type Floor = {
  id: string;
  name: string;
  items: Item[];
};

export type Building = {
  id: string;
  code: string;
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
  floors: Floor[];
};

export type Campus = {
  site: string;
  buildings: Building[];
};

export type AlignMode = "left" | "hcenter" | "right" | "top" | "vcenter" | "bottom";

export type SearchHit =
  | { type: "building"; building: Building }
  | { type: "floor"; building: Building; floor: Floor }
  | { type: "item"; building: Building; floor: Floor; item: Item };

export const STORAGE_KEY = "ziegler-campus-v2";

const FOOTPRINTS: Array<Pick<Building, "code" | "name" | "x" | "y" | "w" | "h">> = [
  { code: "G1", name: "Einkauf", x: 38.2, y: 55.5, w: 20.3, h: 10.1 },
  { code: "G2", name: "", x: 38.2, y: 36, w: 20.3, h: 18.8 },
  { code: "G3", name: "", x: 29.7, y: 36.2, w: 8.1, h: 31.3 },
  { code: "G5", name: "", x: 27.5, y: 36, w: 2, h: 31 },
  { code: "H1", name: "", x: 37, y: 25.5, w: 24, h: 5.1 },
  { code: "H2", name: "", x: 34, y: 25.5, w: 3, h: 5.1 },
  { code: "H1.1", name: "", x: 61, y: 25.5, w: 3.5, h: 5.1 },
  { code: "Z1", name: "", x: 4, y: 55, w: 15, h: 9.5 },
  { code: "Z2", name: "", x: 17.2, y: 45.7, w: 2.5, h: 4.2 },
  { code: "Z3", name: "", x: 8, y: 45.7, w: 9, h: 4.2 },
  { code: "Z4", name: "", x: 4, y: 45.7, w: 3.2, h: 4.2 },
  { code: "F4", name: "", x: 5.5, y: 70.5, w: 13, h: 20 },
  { code: "F2", name: "", x: 21.5, y: 70.4, w: 15.5, h: 12.5 },
  { code: "F1", name: "", x: 37.5, y: 70.8, w: 7.7, h: 12.2 },
  { code: "F3", name: "", x: 45.5, y: 72.4, w: 2.5, h: 8.5 },
  { code: "D5", name: "", x: 21.5, y: 83, w: 12, h: 5.2 },
  { code: "D4", name: "", x: 46.8, y: 88.5, w: 6.5, h: 6 },
  { code: "D3", name: "", x: 53, y: 76.8, w: 10.8, h: 6 },
  { code: "D1", name: "", x: 53, y: 83.1, w: 10.8, h: 5.8 },
  { code: "D2", name: "", x: 53, y: 89, w: 10.8, h: 5.5 },
  { code: "E3", name: "", x: 48.2, y: 76.8, w: 4.1, h: 6.5 },
  { code: "E2", name: "", x: 48, y: 69.5, w: 10.5, h: 5 },
  { code: "E1", name: "", x: 58.7, y: 69.5, w: 5, h: 5 },
  { code: "K", name: "", x: 64.2, y: 62.2, w: 4, h: 11 },
  { code: "L", name: "", x: 70, y: 65, w: 2.5, h: 7.3 },
  { code: "I", name: "", x: 62.7, y: 54.3, w: 2, h: 5 },
  { code: "C3", name: "", x: 67.5, y: 76.6, w: 6.7, h: 7.4 },
  { code: "C2", name: "", x: 74.5, y: 76.8, w: 3.3, h: 7.2 },
  { code: "C1", name: "", x: 67.5, y: 84.5, w: 10.5, h: 10 },
  { code: "B", name: "", x: 79.4, y: 87, w: 3.5, h: 7.5 },
  { code: "A", name: "", x: 83.6, y: 87.2, w: 5.5, h: 5 },
  { code: "N1", name: "", x: 82.5, y: 62.5, w: 3.2, h: 9 },
  { code: "N2", name: "", x: 81.3, y: 57, w: 4, h: 4.5 },
  { code: "N3", name: "", x: 85.5, y: 57, w: 4, h: 4.5 },
  { code: "O", name: "", x: 86.3, y: 62.5, w: 3, h: 9 },
];

export function uid(): string {
  return crypto.randomUUID();
}

export function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

export function snapValue(n: number, on: boolean): number {
  if (!on) return Math.round(n * 10) / 10;
  return Math.round(n / 2) * 2;
}

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "–";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function person(name: string, email: string, phone: string, team: string): Person {
  return { name, email, phone, team };
}

function desk(
  id: string,
  name: string,
  x: number,
  y: number,
  who: Person | null,
  mode: AssignMode = "fixed",
): Item {
  return {
    id,
    kind: "desk",
    name,
    x,
    y,
    w: 10,
    h: 9,
    rotation: 0,
    mode,
    person: who,
    capacity: null,
  };
}

function seedG1(): Floor {
  return {
    id: "floor-g1-1",
    name: "1. Obergeschoss",
    items: [
      {
        id: "zone-g1-einkauf",
        kind: "zone",
        name: "Einkauf",
        x: 3,
        y: 6,
        w: 60,
        h: 88,
        rotation: 0,
        mode: "fixed",
        person: null,
        capacity: null,
      },
      desk(
        "desk-g1-01",
        "Tisch 01",
        6,
        16,
        person("Jianao Li", "jianao.li@ziegler.de", "334", "Einkauf"),
      ),
      desk(
        "desk-g1-02",
        "Tisch 02",
        18,
        16,
        person("Lena Hoffmann", "lena.hoffmann@ziegler.de", "335", "Einkauf"),
      ),
      desk(
        "desk-g1-03",
        "Tisch 03",
        30,
        16,
        person("Tim Berger", "tim.berger@ziegler.de", "336", "Einkauf"),
      ),
      desk(
        "desk-g1-04",
        "Tisch 04",
        42,
        16,
        person("Sara Novak", "sara.novak@ziegler.de", "337", "Disposition"),
      ),
      desk("desk-g1-05", "Tisch 05", 6, 40, null, "shared"),
      desk("desk-g1-06", "Tisch 06", 18, 40, null, "shared"),
      desk("desk-g1-07", "Tisch 07", 30, 40, null, "shared"),
      desk("desk-g1-08", "Tisch 08", 42, 40, null, "shared"),
      {
        id: "room-g1-meet",
        kind: "room",
        name: "Besprechung",
        x: 68,
        y: 12,
        w: 26,
        h: 34,
        rotation: 0,
        mode: "fixed",
        person: null,
        capacity: 8,
      },
      {
        id: "room-g1-phone",
        kind: "room",
        name: "Fokusraum",
        x: 68,
        y: 54,
        w: 26,
        h: 28,
        rotation: 0,
        mode: "fixed",
        person: null,
        capacity: 2,
      },
    ],
  };
}

function seedG2(): Floor {
  return {
    id: "floor-g2-eg",
    name: "Erdgeschoss",
    items: [
      desk("desk-g2-01", "Tisch 01", 8, 18, null, "shared"),
      desk("desk-g2-02", "Tisch 02", 22, 18, null, "shared"),
      desk("desk-g2-03", "Tisch 03", 36, 18, null, "shared"),
      desk("desk-g2-04", "Tisch 04", 50, 18, null, "shared"),
    ],
  };
}

export function seedCampus(): Campus {
  return {
    site: "Werk Giengen",
    buildings: FOOTPRINTS.map((foot) => ({
      id: foot.code,
      ...foot,
      floors: foot.code === "G1" ? [seedG1()] : foot.code === "G2" ? [seedG2()] : [],
    })),
  };
}

export function isCampus(value: unknown): value is Campus {
  if (!value || typeof value !== "object") return false;
  const campus = value as Campus;
  if (typeof campus.site !== "string" || !Array.isArray(campus.buildings)) return false;
  return campus.buildings.every(
    (b) =>
      b &&
      typeof b.id === "string" &&
      typeof b.code === "string" &&
      typeof b.x === "number" &&
      Array.isArray(b.floors),
  );
}

export function loadCampus(fallback: Campus = seedCampus()): Campus {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    return isCampus(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export function saveCampus(campus: Campus): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(campus));
    return true;
  } catch {
    // Storage can be blocked for local files; the current session remains editable.
    return false;
  }
}

const EXPORT_CACHE_KEY = "ziegler-campus-file-cache-v1";
const MAX_CACHED_EXPORTS = 12;

type CampusWindow = Window & {
  __CAMPUS_BOOTSTRAP__?: unknown;
  __CAMPUS_EXPORT_ID__?: unknown;
};

type ExportCache = {
  files: Record<string, Campus>;
  order: string[];
};

function emptyExportCache(): ExportCache {
  return { files: {}, order: [] };
}

function readExportCache(): ExportCache {
  try {
    const raw = localStorage.getItem(EXPORT_CACHE_KEY);
    if (!raw) return emptyExportCache();
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return emptyExportCache();
    const record = parsed as { files?: unknown; order?: unknown };
    const files: Record<string, Campus> = {};
    if (record.files && typeof record.files === "object") {
      for (const [id, value] of Object.entries(record.files)) {
        if (isCampus(value)) files[id] = value;
      }
    }
    const order = Array.isArray(record.order)
      ? record.order.filter((id): id is string => typeof id === "string" && id in files)
      : Object.keys(files);
    return { files, order };
  } catch {
    return emptyExportCache();
  }
}

export function readCampusExportId(): string | null {
  if (typeof window === "undefined") return null;
  const value = (window as CampusWindow).__CAMPUS_EXPORT_ID__;
  return typeof value === "string" && value.length > 0 ? value : null;
}

export function readCampusBootstrap(): Campus | null {
  if (typeof window === "undefined") return null;
  const value = (window as CampusWindow).__CAMPUS_BOOTSTRAP__;
  return isCampus(value) ? value : null;
}

export function loadCachedExport(exportId: string): Campus | null {
  return readExportCache().files[exportId] ?? null;
}

export function saveCachedExport(exportId: string, campus: Campus): boolean {
  try {
    const cache = readExportCache();
    cache.files[exportId] = campus;
    cache.order = [exportId, ...cache.order.filter((id) => id !== exportId)].slice(
      0,
      MAX_CACHED_EXPORTS,
    );
    for (const id of Object.keys(cache.files)) {
      if (!cache.order.includes(id)) delete cache.files[id];
    }
    localStorage.setItem(EXPORT_CACHE_KEY, JSON.stringify(cache));
    return true;
  } catch {
    return false;
  }
}

// Offline HTML embeds the export snapshot plus a stable file id.
// Edits for that id win on the next open; a newly exported file has a new id,
// so it still opens with its own snapshot instead of another file's cache.
export function resolvePersistedCampus(): Campus {
  const exportId = readCampusExportId();
  const bootstrap = readCampusBootstrap();
  if (exportId) return loadCachedExport(exportId) ?? bootstrap ?? loadCampus();
  return bootstrap ?? loadCampus();
}

export function persistCampus(campus: Campus): boolean {
  const exportId = readCampusExportId();
  if (exportId) return saveCachedExport(exportId, campus);
  return saveCampus(campus);
}

export function campusStats(campus: Campus) {
  const items = campus.buildings.flatMap((b) => b.floors.flatMap((f) => f.items));
  const desks = items.filter((i) => i.kind === "desk");
  const rooms = items.filter((i) => i.kind === "room");
  const people = desks.filter((d) => d.person?.name).length;
  return {
    buildings: campus.buildings.length,
    floors: campus.buildings.reduce((n, b) => n + b.floors.length, 0),
    desks: desks.length,
    rooms: rooms.length,
    people,
    free: desks.length - people,
    occupancy: desks.length ? Math.round((people / desks.length) * 100) : 0,
  };
}

export function searchCampus(campus: Campus, query: string): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const hits: SearchHit[] = [];
  for (const building of campus.buildings) {
    if (`${building.code} ${building.name}`.toLowerCase().includes(q)) {
      hits.push({ type: "building", building });
    }
    for (const floor of building.floors) {
      if (floor.name.toLowerCase().includes(q)) hits.push({ type: "floor", building, floor });
      for (const item of floor.items) {
        const who = item.person
          ? `${item.person.name} ${item.person.email} ${item.person.phone} ${item.person.team}`
          : "";
        if (`${item.name} ${who}`.toLowerCase().includes(q)) {
          hits.push({ type: "item", building, floor, item });
        }
      }
    }
  }
  return hits.slice(0, 12);
}

export function listPeople(campus: Campus) {
  const rows: Array<{ building: Building; floor: Floor; item: Item; person: Person }> = [];
  for (const building of campus.buildings) {
    for (const floor of building.floors) {
      for (const item of floor.items) {
        if (item.person?.name) rows.push({ building, floor, item, person: item.person });
      }
    }
  }
  return rows.sort((a, b) => a.person.name.localeCompare(b.person.name, "de"));
}

export function listDesks(campus: Campus) {
  const rows: Array<{ building: Building; floor: Floor; item: Item }> = [];
  for (const building of campus.buildings) {
    for (const floor of building.floors) {
      for (const item of floor.items) {
        if (item.kind === "desk") rows.push({ building, floor, item });
      }
    }
  }
  return rows;
}

export function mapBuilding(campus: Campus, id: string, fn: (b: Building) => Building): Campus {
  return { ...campus, buildings: campus.buildings.map((b) => (b.id === id ? fn(b) : b)) };
}

export function mapFloor(
  campus: Campus,
  bid: string,
  fid: string,
  fn: (f: Floor) => Floor,
): Campus {
  return mapBuilding(campus, bid, (b) => ({
    ...b,
    floors: b.floors.map((f) => (f.id === fid ? fn(f) : f)),
  }));
}

export function nextItemName(items: Item[], kind: ItemKind): string {
  const label = kind === "desk" ? "Tisch" : kind === "room" ? "Raum" : "Bereich";
  const n = items.filter((i) => i.kind === kind).length + 1;
  return `${label} ${String(n).padStart(2, "0")}`;
}

export function defaultSize(kind: ItemKind): { w: number; h: number } {
  if (kind === "desk") return { w: 10, h: 9 };
  if (kind === "room") return { w: 18, h: 14 };
  return { w: 34, h: 28 };
}

export function makeItem(items: Item[], kind: ItemKind, x: number, y: number): Item {
  const size = defaultSize(kind);
  return {
    id: uid(),
    kind,
    name: nextItemName(items, kind),
    x: clamp(x - size.w / 2, 0, 100 - size.w),
    y: clamp(y - size.h / 2, 0, 100 - size.h),
    w: size.w,
    h: size.h,
    rotation: 0,
    mode: kind === "desk" ? "shared" : "fixed",
    person: null,
    capacity: kind === "room" ? 6 : null,
  };
}

export function cleanPerson(p: Person): Person | null {
  const person = {
    name: p.name.trim(),
    email: p.email.trim(),
    phone: p.phone.trim(),
    team: p.team.trim(),
  };
  if (!person.name && !person.email && !person.phone && !person.team) return null;
  return person;
}

export function alignItems(items: Item[], ids: string[], mode: AlignMode): Item[] {
  const chosen = items.filter((i) => ids.includes(i.id));
  if (chosen.length < 2) return items;
  const left = Math.min(...chosen.map((d) => d.x));
  const right = Math.max(...chosen.map((d) => d.x + d.w));
  const top = Math.min(...chosen.map((d) => d.y));
  const bottom = Math.max(...chosen.map((d) => d.y + d.h));
  const cx = (left + right) / 2;
  const cy = (top + bottom) / 2;
  return items.map((d) => {
    if (!ids.includes(d.id)) return d;
    let x = d.x;
    let y = d.y;
    if (mode === "left") x = left;
    if (mode === "hcenter") x = cx - d.w / 2;
    if (mode === "right") x = right - d.w;
    if (mode === "top") y = top;
    if (mode === "vcenter") y = cy - d.h / 2;
    if (mode === "bottom") y = bottom - d.h;
    return { ...d, x: clamp(x, 0, 100 - d.w), y: clamp(y, 0, 100 - d.h) };
  });
}

export function rotated(d: Item, dir: 1 | -1): Item {
  const cx = d.x + d.w / 2;
  const cy = d.y + d.h / 2;
  const w = d.h;
  const h = d.w;
  return {
    ...d,
    w,
    h,
    x: clamp(cx - w / 2, 0, 100 - w),
    y: clamp(cy - h / 2, 0, 100 - h),
    rotation: (d.rotation + dir * 90 + 360) % 360,
  };
}

export function duplicated(d: Item): Item {
  return {
    ...d,
    id: uid(),
    name: `${d.name} Kopie`,
    x: clamp(d.x + 3, 0, 100 - d.w),
    y: clamp(d.y + 3, 0, 100 - d.h),
    person: d.person ? { ...d.person } : null,
  };
}

export function cloneFloor(floor: Floor, name: string): Floor {
  return {
    id: uid(),
    name,
    items: floor.items.map((item) => ({
      ...item,
      id: uid(),
      person: item.person ? { ...item.person } : null,
    })),
  };
}

export function moveInList<T>(list: T[], index: number, dir: -1 | 1): T[] {
  const j = index + dir;
  if (index < 0 || j < 0 || j >= list.length) return list;
  const next = list.slice();
  const [row] = next.splice(index, 1);
  next.splice(j, 0, row);
  return next;
}

export function intersects(
  a: { x: number; y: number; w: number; h: number },
  b: { x: number; y: number; w: number; h: number },
): boolean {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

export function emptyPerson(): Person {
  return { name: "", email: "", phone: "", team: "" };
}
