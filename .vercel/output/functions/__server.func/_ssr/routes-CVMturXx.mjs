import { i as __toESM } from "../_runtime.mjs";
import { q as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as Building2, D as AlignEndVertical, E as AlignRight, O as AlignCenterVertical, S as ChevronLeft, T as AlignLeft, _ as LocateFixed, a as Upload, b as DoorOpen, c as Trash2, d as RotateCw, f as RotateCcw, g as Map$1, h as MousePointer2, i as Users, k as AlignCenterHorizontal, l as Square, m as Plus, n as ZoomOut, o as Undo2, p as Redo2, r as X, t as ZoomIn, u as Search, v as LayoutGrid, w as AlignStartVertical, x as Copy, y as Download } from "../_libs/lucide-react.mjs";
import { n as toast, t as Toaster } from "../_libs/sonner.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CVMturXx.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STORAGE_KEY = "ziegler-campus-v2";
var FOOTPRINTS = [
	{
		code: "G1",
		name: "Einkauf",
		x: 38.2,
		y: 55.5,
		w: 20.3,
		h: 10.1
	},
	{
		code: "G2",
		name: "",
		x: 38.2,
		y: 36,
		w: 20.3,
		h: 18.8
	},
	{
		code: "G3",
		name: "",
		x: 29.7,
		y: 36.2,
		w: 8.1,
		h: 31.3
	},
	{
		code: "G5",
		name: "",
		x: 27.5,
		y: 36,
		w: 2,
		h: 31
	},
	{
		code: "H1",
		name: "",
		x: 37,
		y: 25.5,
		w: 24,
		h: 5.1
	},
	{
		code: "H2",
		name: "",
		x: 34,
		y: 25.5,
		w: 3,
		h: 5.1
	},
	{
		code: "H1.1",
		name: "",
		x: 61,
		y: 25.5,
		w: 3.5,
		h: 5.1
	},
	{
		code: "Z1",
		name: "",
		x: 4,
		y: 55,
		w: 15,
		h: 9.5
	},
	{
		code: "Z2",
		name: "",
		x: 17.2,
		y: 45.7,
		w: 2.5,
		h: 4.2
	},
	{
		code: "Z3",
		name: "",
		x: 8,
		y: 45.7,
		w: 9,
		h: 4.2
	},
	{
		code: "Z4",
		name: "",
		x: 4,
		y: 45.7,
		w: 3.2,
		h: 4.2
	},
	{
		code: "F4",
		name: "",
		x: 5.5,
		y: 70.5,
		w: 13,
		h: 20
	},
	{
		code: "F2",
		name: "",
		x: 21.5,
		y: 70.4,
		w: 15.5,
		h: 12.5
	},
	{
		code: "F1",
		name: "",
		x: 37.5,
		y: 70.8,
		w: 7.7,
		h: 12.2
	},
	{
		code: "F3",
		name: "",
		x: 45.5,
		y: 72.4,
		w: 2.5,
		h: 8.5
	},
	{
		code: "D5",
		name: "",
		x: 21.5,
		y: 83,
		w: 12,
		h: 5.2
	},
	{
		code: "D4",
		name: "",
		x: 46.8,
		y: 88.5,
		w: 6.5,
		h: 6
	},
	{
		code: "D3",
		name: "",
		x: 53,
		y: 76.8,
		w: 10.8,
		h: 6
	},
	{
		code: "D1",
		name: "",
		x: 53,
		y: 83.1,
		w: 10.8,
		h: 5.8
	},
	{
		code: "D2",
		name: "",
		x: 53,
		y: 89,
		w: 10.8,
		h: 5.5
	},
	{
		code: "E3",
		name: "",
		x: 48.2,
		y: 76.8,
		w: 4.1,
		h: 6.5
	},
	{
		code: "E2",
		name: "",
		x: 48,
		y: 69.5,
		w: 10.5,
		h: 5
	},
	{
		code: "E1",
		name: "",
		x: 58.7,
		y: 69.5,
		w: 5,
		h: 5
	},
	{
		code: "K",
		name: "",
		x: 64.2,
		y: 62.2,
		w: 4,
		h: 11
	},
	{
		code: "L",
		name: "",
		x: 70,
		y: 65,
		w: 2.5,
		h: 7.3
	},
	{
		code: "I",
		name: "",
		x: 62.7,
		y: 54.3,
		w: 2,
		h: 5
	},
	{
		code: "C3",
		name: "",
		x: 67.5,
		y: 76.6,
		w: 6.7,
		h: 7.4
	},
	{
		code: "C2",
		name: "",
		x: 74.5,
		y: 76.8,
		w: 3.3,
		h: 7.2
	},
	{
		code: "C1",
		name: "",
		x: 67.5,
		y: 84.5,
		w: 10.5,
		h: 10
	},
	{
		code: "B",
		name: "",
		x: 79.4,
		y: 87,
		w: 3.5,
		h: 7.5
	},
	{
		code: "A",
		name: "",
		x: 83.6,
		y: 87.2,
		w: 5.5,
		h: 5
	},
	{
		code: "N1",
		name: "",
		x: 82.5,
		y: 62.5,
		w: 3.2,
		h: 9
	},
	{
		code: "N2",
		name: "",
		x: 81.3,
		y: 57,
		w: 4,
		h: 4.5
	},
	{
		code: "N3",
		name: "",
		x: 85.5,
		y: 57,
		w: 4,
		h: 4.5
	},
	{
		code: "O",
		name: "",
		x: 86.3,
		y: 62.5,
		w: 3,
		h: 9
	}
];
function uid() {
	return crypto.randomUUID();
}
function clamp(n, min, max) {
	return Math.max(min, Math.min(max, n));
}
function snapValue(n, on) {
	if (!on) return Math.round(n * 10) / 10;
	return Math.round(n / 2) * 2;
}
function initials(name) {
	const parts = name.trim().split(/\s+/).filter(Boolean);
	if (!parts.length) return "–";
	if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
	return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
function person(name, email, phone, team) {
	return {
		name,
		email,
		phone,
		team
	};
}
function desk(id, name, x, y, who, mode = "fixed") {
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
		capacity: null
	};
}
function seedG1() {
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
				capacity: null
			},
			desk("desk-g1-01", "Tisch 01", 6, 16, person("Jianao Li", "jianao.li@ziegler.de", "334", "Einkauf")),
			desk("desk-g1-02", "Tisch 02", 18, 16, person("Lena Hoffmann", "lena.hoffmann@ziegler.de", "335", "Einkauf")),
			desk("desk-g1-03", "Tisch 03", 30, 16, person("Tim Berger", "tim.berger@ziegler.de", "336", "Einkauf")),
			desk("desk-g1-04", "Tisch 04", 42, 16, person("Sara Novak", "sara.novak@ziegler.de", "337", "Disposition")),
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
				capacity: 8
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
				capacity: 2
			}
		]
	};
}
function seedG2() {
	return {
		id: "floor-g2-eg",
		name: "Erdgeschoss",
		items: [
			desk("desk-g2-01", "Tisch 01", 8, 18, null, "shared"),
			desk("desk-g2-02", "Tisch 02", 22, 18, null, "shared"),
			desk("desk-g2-03", "Tisch 03", 36, 18, null, "shared"),
			desk("desk-g2-04", "Tisch 04", 50, 18, null, "shared")
		]
	};
}
function seedCampus() {
	return {
		site: "Werk Giengen",
		buildings: FOOTPRINTS.map((foot) => ({
			id: foot.code,
			...foot,
			floors: foot.code === "G1" ? [seedG1()] : foot.code === "G2" ? [seedG2()] : []
		}))
	};
}
function isCampus(value) {
	if (!value || typeof value !== "object") return false;
	const campus = value;
	if (typeof campus.site !== "string" || !Array.isArray(campus.buildings)) return false;
	return campus.buildings.every((b) => b && typeof b.id === "string" && typeof b.code === "string" && typeof b.x === "number" && Array.isArray(b.floors));
}
function loadCampus() {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return seedCampus();
		const parsed = JSON.parse(raw);
		return isCampus(parsed) ? parsed : seedCampus();
	} catch {
		return seedCampus();
	}
}
function saveCampus(campus) {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(campus));
}
function campusStats(campus) {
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
		occupancy: desks.length ? Math.round(people / desks.length * 100) : 0
	};
}
function searchCampus(campus, query) {
	const q = query.trim().toLowerCase();
	if (!q) return [];
	const hits = [];
	for (const building of campus.buildings) {
		if (`${building.code} ${building.name}`.toLowerCase().includes(q)) hits.push({
			type: "building",
			building
		});
		for (const floor of building.floors) {
			if (floor.name.toLowerCase().includes(q)) hits.push({
				type: "floor",
				building,
				floor
			});
			for (const item of floor.items) {
				const who = item.person ? `${item.person.name} ${item.person.email} ${item.person.phone} ${item.person.team}` : "";
				if (`${item.name} ${who}`.toLowerCase().includes(q)) hits.push({
					type: "item",
					building,
					floor,
					item
				});
			}
		}
	}
	return hits.slice(0, 12);
}
function listPeople(campus) {
	const rows = [];
	for (const building of campus.buildings) for (const floor of building.floors) for (const item of floor.items) if (item.person?.name) rows.push({
		building,
		floor,
		item,
		person: item.person
	});
	return rows.sort((a, b) => a.person.name.localeCompare(b.person.name, "de"));
}
function listDesks(campus) {
	const rows = [];
	for (const building of campus.buildings) for (const floor of building.floors) for (const item of floor.items) if (item.kind === "desk") rows.push({
		building,
		floor,
		item
	});
	return rows;
}
function mapBuilding(campus, id, fn) {
	return {
		...campus,
		buildings: campus.buildings.map((b) => b.id === id ? fn(b) : b)
	};
}
function mapFloor(campus, bid, fid, fn) {
	return mapBuilding(campus, bid, (b) => ({
		...b,
		floors: b.floors.map((f) => f.id === fid ? fn(f) : f)
	}));
}
function nextItemName(items, kind) {
	const label = kind === "desk" ? "Tisch" : kind === "room" ? "Raum" : "Bereich";
	const n = items.filter((i) => i.kind === kind).length + 1;
	return `${label} ${String(n).padStart(2, "0")}`;
}
function defaultSize(kind) {
	if (kind === "desk") return {
		w: 10,
		h: 9
	};
	if (kind === "room") return {
		w: 18,
		h: 14
	};
	return {
		w: 34,
		h: 28
	};
}
function makeItem(items, kind, x, y) {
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
		capacity: kind === "room" ? 6 : null
	};
}
function cleanPerson(p) {
	const person = {
		name: p.name.trim(),
		email: p.email.trim(),
		phone: p.phone.trim(),
		team: p.team.trim()
	};
	if (!person.name && !person.email && !person.phone && !person.team) return null;
	return person;
}
function alignItems(items, ids, mode) {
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
		return {
			...d,
			x: clamp(x, 0, 100 - d.w),
			y: clamp(y, 0, 100 - d.h)
		};
	});
}
function rotated(d, dir) {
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
		rotation: (d.rotation + dir * 90 + 360) % 360
	};
}
function duplicated(d) {
	return {
		...d,
		id: uid(),
		name: `${d.name} Kopie`,
		x: clamp(d.x + 3, 0, 100 - d.w),
		y: clamp(d.y + 3, 0, 100 - d.h),
		person: d.person ? { ...d.person } : null
	};
}
function cloneFloor(floor, name) {
	return {
		id: uid(),
		name,
		items: floor.items.map((item) => ({
			...item,
			id: uid(),
			person: item.person ? { ...item.person } : null
		}))
	};
}
function moveInList(list, index, dir) {
	const j = index + dir;
	if (index < 0 || j < 0 || j >= list.length) return list;
	const next = list.slice();
	const [row] = next.splice(index, 1);
	next.splice(j, 0, row);
	return next;
}
function intersects(a, b) {
	return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}
function emptyPerson() {
	return {
		name: "",
		email: "",
		phone: "",
		team: ""
	};
}
var Ctx = (0, import_react.createContext)(null);
function CampusProvider({ children }) {
	const [campus, setCampus] = (0, import_react.useState)(seedCampus);
	const [ready, setReady] = (0, import_react.useState)(false);
	const [tick, setTick] = (0, import_react.useState)(0);
	const [view, setView] = (0, import_react.useState)("map");
	const [buildingId, setBuildingId] = (0, import_react.useState)(null);
	const [floorId, setFloorId] = (0, import_react.useState)(null);
	const [focusId, setFocusId] = (0, import_react.useState)(null);
	const campusRef = (0, import_react.useRef)(campus);
	const past = (0, import_react.useRef)([]);
	const future = (0, import_react.useRef)([]);
	const gestureBase = (0, import_react.useRef)(null);
	campusRef.current = campus;
	(0, import_react.useEffect)(() => {
		setCampus(loadCampus());
		setReady(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (ready) saveCampus(campus);
	}, [campus, ready]);
	const bump = () => setTick((t) => t + 1);
	const commit = (recipe) => {
		setCampus((prev) => {
			const next = recipe(prev);
			if (next === prev) return prev;
			past.current.push(prev);
			if (past.current.length > 60) past.current.shift();
			future.current = [];
			return next;
		});
		bump();
	};
	const patch = (recipe) => {
		setCampus((prev) => recipe(prev));
	};
	const beginGesture = () => {
		gestureBase.current = campusRef.current;
	};
	const endGesture = () => {
		const base = gestureBase.current;
		gestureBase.current = null;
		if (!base) return;
		window.setTimeout(() => {
			if (campusRef.current !== base) {
				past.current.push(base);
				if (past.current.length > 60) past.current.shift();
				future.current = [];
				bump();
			}
		}, 0);
	};
	const undo = () => {
		setCampus((prev) => {
			const entry = past.current.pop();
			if (!entry) return prev;
			future.current.push(prev);
			return entry;
		});
		bump();
	};
	const redo = () => {
		setCampus((prev) => {
			const entry = future.current.pop();
			if (!entry) return prev;
			past.current.push(prev);
			return entry;
		});
		bump();
	};
	const replaceCampus = (next) => {
		past.current = [];
		future.current = [];
		setCampus(next);
		setBuildingId(null);
		setFloorId(null);
		setFocusId(null);
		setView("map");
		bump();
	};
	const openBuilding = (id, nextFloor, nextFocus) => {
		const building = campusRef.current.buildings.find((b) => b.id === id);
		setBuildingId(id);
		setFloorId(nextFloor === void 0 ? building?.floors[0]?.id ?? null : nextFloor);
		setFocusId(nextFocus ?? null);
		setView("map");
	};
	const value = (0, import_react.useMemo)(() => ({
		campus,
		ready,
		canUndo: past.current.length > 0,
		canRedo: future.current.length > 0,
		commit,
		patch,
		beginGesture,
		endGesture,
		undo,
		redo,
		replaceCampus,
		view,
		setView,
		buildingId,
		floorId,
		focusId,
		openBuilding,
		closeBuilding: () => {
			setBuildingId(null);
			setFloorId(null);
			setFocusId(null);
		},
		setFloorId,
		setFocusId
	}), [
		campus,
		ready,
		tick,
		view,
		buildingId,
		floorId,
		focusId
	]);
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid h-dvh place-items-center bg-bg text-sm text-muted",
		children: "Lageplan wird geladen"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ctx.Provider, {
		value,
		children
	});
}
function useCampus() {
	const store = (0, import_react.useContext)(Ctx);
	if (!store) throw new Error("useCampus außerhalb des Campus");
	return store;
}
function Button({ variant = "line", size = "md", className, type = "button", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type,
		className: clsx("btn inline-flex shrink-0 items-center justify-center gap-2 rounded-sm font-medium transition-opacity", size === "icon" ? "h-11 w-11" : "h-11 px-3 text-sm", variant === "primary" && "bg-accent text-accent-ink", variant === "line" && "border border-line bg-surface text-ink", variant === "ghost" && "bg-transparent text-ink", variant === "danger" && "bg-transparent text-accent", "disabled:opacity-40", className),
		...props
	});
}
function Field({ label, ...props }) {
	const id = (0, import_react.useId)();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block text-sm",
		htmlFor: id,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "mb-1 block text-xs font-medium text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			id,
			className: "h-11 w-full rounded-sm border border-line bg-surface px-3 text-sm text-ink outline-none",
			...props
		})]
	});
}
function Modal({ open, title, children, onClose }) {
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onKey = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open, onClose]);
	if (!open) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-end justify-center bg-ink/40 sm:items-center",
		onMouseDown: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-label": title,
			className: "shadow-panel max-h-[85dvh] w-full overflow-auto rounded-t-xl bg-surface p-4 sm:max-w-md sm:rounded-xl sm:p-5",
			onMouseDown: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "icon",
					onClick: onClose,
					"aria-label": "Schließen",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
				})]
			}), children]
		})
	});
}
function clientToPercent(el, clientX, clientY) {
	const world = el.closest("[data-world]");
	if (!world) return null;
	const rect = world.getBoundingClientRect();
	if (rect.width === 0 || rect.height === 0) return null;
	return {
		x: (clientX - rect.left) / rect.width * 100,
		y: (clientY - rect.top) / rect.height * 100
	};
}
function bindDrag(event, handlers) {
	if (event.button !== 0) return;
	event.stopPropagation();
	event.preventDefault();
	const world = event.currentTarget.closest("[data-world]");
	if (!world) return;
	const rect = world.getBoundingClientRect();
	const sx = event.clientX;
	const sy = event.clientY;
	let started = false;
	const move = (ev) => {
		if (!started) {
			if (Math.hypot(ev.clientX - sx, ev.clientY - sy) < 4) return;
			started = true;
			handlers.onStart?.();
		}
		handlers.onMove((ev.clientX - sx) / rect.width * 100, (ev.clientY - sy) / rect.height * 100);
	};
	const up = () => {
		window.removeEventListener("pointermove", move);
		window.removeEventListener("pointerup", up);
		handlers.onEnd?.(started);
	};
	window.addEventListener("pointermove", move);
	window.addEventListener("pointerup", up);
}
var Viewport = (0, import_react.forwardRef)(function Viewport({ worldW, worldH, fitKey, className, onTap, onMarquee, onZoom, children }, ref) {
	const hostRef = (0, import_react.useRef)(null);
	const [zoom, setZoom] = (0, import_react.useState)(1);
	const [pan, setPan] = (0, import_react.useState)({
		x: 0,
		y: 0
	});
	const [fitted, setFitted] = (0, import_react.useState)(false);
	const [band, setBand] = (0, import_react.useState)(null);
	const zoomRef = (0, import_react.useRef)(zoom);
	const panRef = (0, import_react.useRef)(pan);
	const userAdjusted = (0, import_react.useRef)(false);
	const pointers = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const gesture = (0, import_react.useRef)(null);
	zoomRef.current = zoom;
	panRef.current = pan;
	const fit = () => {
		const el = hostRef.current;
		if (!el) return;
		const rect = el.getBoundingClientRect();
		if (rect.width < 20 || rect.height < 20) return;
		const next = Math.min(rect.width / worldW, rect.height / worldH) * .94;
		userAdjusted.current = false;
		setZoom(next);
		setPan({
			x: (rect.width - worldW * next) / 2,
			y: (rect.height - worldH * next) / 2
		});
		setFitted(true);
	};
	const zoomBy = (factor) => {
		const el = hostRef.current;
		if (!el) return;
		const rect = el.getBoundingClientRect();
		const cx = rect.width / 2;
		const cy = rect.height / 2;
		const z = zoomRef.current;
		const next = clamp(z * factor, .25, 5);
		const worldX = (cx - panRef.current.x) / z;
		const worldY = (cy - panRef.current.y) / z;
		userAdjusted.current = true;
		setZoom(next);
		setPan({
			x: cx - worldX * next,
			y: cy - worldY * next
		});
	};
	const panBy = (dx, dy) => {
		userAdjusted.current = true;
		setPan((current) => ({
			x: current.x + dx,
			y: current.y + dy
		}));
	};
	(0, import_react.useImperativeHandle)(ref, () => ({
		fit,
		zoomBy,
		panBy
	}));
	(0, import_react.useEffect)(() => {
		onZoom?.(zoom);
	}, [zoom, onZoom]);
	(0, import_react.useEffect)(() => {
		const el = hostRef.current;
		if (!el) return;
		fit();
		const observer = new ResizeObserver(() => {
			if (!userAdjusted.current) fit();
		});
		observer.observe(el);
		return () => observer.disconnect();
	}, [
		worldW,
		worldH,
		fitKey
	]);
	(0, import_react.useEffect)(() => {
		const el = hostRef.current;
		if (!el) return;
		const onWheel = (event) => {
			event.preventDefault();
			const rect = el.getBoundingClientRect();
			const z = zoomRef.current;
			const current = panRef.current;
			const next = clamp(z * Math.exp(-event.deltaY * .0014), .25, 5);
			const px = event.clientX - rect.left;
			const py = event.clientY - rect.top;
			userAdjusted.current = true;
			setZoom(next);
			setPan({
				x: px - worldX(px, current.x, z) * next,
				y: py - worldY(py, current.y, z) * next
			});
		};
		el.addEventListener("wheel", onWheel, { passive: false });
		return () => el.removeEventListener("wheel", onWheel);
	}, []);
	const toWorld = (clientX, clientY) => {
		const rect = hostRef.current.getBoundingClientRect();
		const z = zoomRef.current;
		const current = panRef.current;
		return {
			x: (clientX - rect.left - current.x) / z,
			y: (clientY - rect.top - current.y) / z
		};
	};
	const onPointerDown = (event) => {
		if (event.button !== 0 && event.button !== 1) return;
		if (event.target.closest("[data-item],[data-ui]")) return;
		event.currentTarget.setPointerCapture(event.pointerId);
		pointers.current.set(event.pointerId, {
			x: event.clientX,
			y: event.clientY
		});
		if (pointers.current.size === 1) gesture.current = {
			mode: "pending",
			x: event.clientX,
			y: event.clientY,
			shift: event.shiftKey,
			origin: { ...panRef.current },
			pinch: null,
			band: null
		};
		else if (pointers.current.size >= 2 && gesture.current) {
			const [a, b] = [...pointers.current.values()];
			const dist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
			const rect = event.currentTarget.getBoundingClientRect();
			const px = (a.x + b.x) / 2 - rect.left;
			const py = (a.y + b.y) / 2 - rect.top;
			const z = zoomRef.current;
			gesture.current.mode = "pinch";
			gesture.current.pinch = {
				dist,
				zoom: z,
				worldX: (px - panRef.current.x) / z,
				worldY: (py - panRef.current.y) / z
			};
			gesture.current.band = null;
			setBand(null);
		}
	};
	const onPointerMove = (event) => {
		if (!pointers.current.has(event.pointerId)) return;
		pointers.current.set(event.pointerId, {
			x: event.clientX,
			y: event.clientY
		});
		const current = gesture.current;
		if (!current) return;
		if (pointers.current.size >= 2 && current.pinch) {
			const [a, b] = [...pointers.current.values()];
			const dist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
			const rect = event.currentTarget.getBoundingClientRect();
			const px = (a.x + b.x) / 2 - rect.left;
			const py = (a.y + b.y) / 2 - rect.top;
			const next = clamp(current.pinch.zoom * (dist / current.pinch.dist), .25, 5);
			userAdjusted.current = true;
			setZoom(next);
			setPan({
				x: px - current.pinch.worldX * next,
				y: py - current.pinch.worldY * next
			});
			return;
		}
		if (current.mode === "pinch") return;
		const dist = Math.hypot(event.clientX - current.x, event.clientY - current.y);
		if (current.mode === "pending") {
			if (dist < 5) return;
			current.mode = current.shift ? "marquee" : "pan";
		}
		if (current.mode === "pan") {
			userAdjusted.current = true;
			setPan({
				x: current.origin.x + event.clientX - current.x,
				y: current.origin.y + event.clientY - current.y
			});
		} else if (current.mode === "marquee") {
			const a = toWorld(current.x, current.y);
			const b = toWorld(event.clientX, event.clientY);
			const next = {
				x: Math.min(a.x, b.x),
				y: Math.min(a.y, b.y),
				w: Math.abs(b.x - a.x),
				h: Math.abs(b.y - a.y)
			};
			current.band = next;
			setBand(next);
		}
	};
	const endPointer = (event) => {
		if (!pointers.current.has(event.pointerId)) return;
		pointers.current.delete(event.pointerId);
		const current = gesture.current;
		if (!current) return;
		if (pointers.current.size === 0) {
			if (current.mode === "pending") {
				const world = toWorld(current.x, current.y);
				onTap?.({
					x: world.x / worldW * 100,
					y: world.y / worldH * 100
				});
			} else if (current.mode === "marquee" && current.band) {
				const rect = current.band;
				onMarquee?.({
					x: rect.x / worldW * 100,
					y: rect.y / worldH * 100,
					w: rect.w / worldW * 100,
					h: rect.h / worldH * 100
				});
			}
			gesture.current = null;
			setBand(null);
		} else if (current.mode === "pinch") {
			current.mode = "pending";
			current.pinch = null;
			const left = [...pointers.current.values()][0];
			current.x = left.x;
			current.y = left.y;
			current.origin = { ...panRef.current };
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: hostRef,
		onPointerDown,
		onPointerMove,
		onPointerUp: endPointer,
		onPointerCancel: endPointer,
		className: clsx("relative overflow-hidden bg-bg touch-none", className),
		style: { opacity: fitted ? 1 : 0 },
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-world": true,
			className: "absolute top-0 left-0 border border-line-strong bg-surface",
			style: {
				width: worldW,
				height: worldH,
				transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
				transformOrigin: "0 0",
				backgroundImage: "linear-gradient(to right, var(--color-line) 1px, transparent 1px), linear-gradient(to bottom, var(--color-line) 1px, transparent 1px)",
				backgroundSize: "48px 48px"
			},
			children: [children, band && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute border-2 border-accent bg-accent/10",
				style: {
					left: band.x,
					top: band.y,
					width: band.w,
					height: band.h
				}
			})]
		})
	});
});
function worldX(px, panX, zoom) {
	return (px - panX) / zoom;
}
function worldY(py, panY, zoom) {
	return (py - panY) / zoom;
}
var WORLD_W$1 = 1200;
var WORLD_H$1 = 800;
function SiteMap() {
	const { campus, commit, patch, beginGesture, endGesture, openBuilding } = useCampus();
	const [edit, setEdit] = (0, import_react.useState)(false);
	const [selectedId, setSelectedId] = (0, import_react.useState)(null);
	const [addOpen, setAddOpen] = (0, import_react.useState)(false);
	const [zoomLabel, setZoomLabel] = (0, import_react.useState)(100);
	const viewRef = (0, import_react.useRef)(null);
	const movedRef = (0, import_react.useRef)(false);
	const stats = campusStats(campus);
	const selected = campus.buildings.find((b) => b.id === selectedId) ?? null;
	const addBuilding = (code, name) => {
		const clean = code.trim();
		if (!/^[A-Za-z0-9.]{1,8}$/.test(clean)) {
			toast.error("Kürzel: 1–8 Zeichen, Buchstaben, Zahlen oder Punkt");
			return false;
		}
		if (campus.buildings.some((b) => b.code.toLowerCase() === clean.toLowerCase())) {
			toast.error("Dieses Kürzel gibt es schon");
			return false;
		}
		const building = {
			id: uid(),
			code: clean.toUpperCase(),
			name: name.trim(),
			x: 8,
			y: 8,
			w: 12,
			h: 8,
			floors: []
		};
		commit((c) => ({
			...c,
			buildings: [...c.buildings, building]
		}));
		setEdit(true);
		setSelectedId(building.id);
		toast.success(`${building.code} angelegt — auf dem Plan platzieren`);
		return true;
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full min-h-0 flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-semibold tracking-tight",
						children: "Werk Giengen"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [
							stats.buildings,
							" Gebäude · ",
							stats.floors,
							" Etagen · ",
							stats.occupancy,
							"% belegt"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "primary",
						onClick: () => setAddOpen(true),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 18 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden sm:inline",
							children: "Gebäude"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: edit ? "primary" : "line",
						"aria-pressed": edit,
						onClick: () => {
							setEdit((v) => !v);
							setSelectedId(null);
						},
						children: edit ? "Fertig" : "Anordnen"
					})]
				})]
			}),
			edit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "border-b border-line bg-accent-soft px-4 py-2 text-sm text-ink",
				children: "Gebäude ziehen und an der Ecke skalieren. Antippen wählt aus, Öffnen geht in die Etagen."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative min-h-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Viewport, {
					ref: viewRef,
					worldW: WORLD_W$1,
					worldH: WORLD_H$1,
					fitKey: "site",
					className: "h-full w-full",
					onZoom: (z) => setZoomLabel(Math.round(z * 100)),
					onTap: () => {
						if (edit) setSelectedId(null);
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pointer-events-none absolute top-3 left-3 rounded-sm bg-surface/90 px-2 py-1 text-xs font-medium text-muted",
							children: "Werk Giengen"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pointer-events-none absolute top-3 right-3 text-xs font-medium text-muted",
							children: "Norden"
						}),
						campus.buildings.map((building) => {
							const active = selectedId === building.id;
							const livedIn = building.floors.length > 0;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-item": true,
								role: "button",
								tabIndex: 0,
								"aria-label": `Gebäude ${building.code}${building.name ? ` ${building.name}` : ""}`,
								className: `absolute flex items-center justify-center border-2 ${active ? "z-20 border-accent" : livedIn ? "z-10 border-ok bg-ok-soft" : "z-10 border-ink bg-surface"}`,
								style: {
									left: `${building.x}%`,
									top: `${building.y}%`,
									width: `${building.w}%`,
									height: `${building.h}%`
								},
								onPointerDown: edit ? (event) => {
									const start = {
										x: building.x,
										y: building.y
									};
									bindDrag(event, {
										onStart: beginGesture,
										onMove: (dx, dy) => {
											patch((c) => ({
												...c,
												buildings: c.buildings.map((b) => b.id === building.id ? {
													...b,
													x: clamp(snapValue(start.x + dx, true), 0, 100 - b.w),
													y: clamp(snapValue(start.y + dy, true), 0, 100 - b.h)
												} : b)
											}));
										},
										onEnd: (moved) => {
											movedRef.current = moved;
											endGesture();
										}
									});
								} : void 0,
								onClick: () => {
									if (movedRef.current) {
										movedRef.current = false;
										return;
									}
									if (edit) setSelectedId(building.id);
									else openBuilding(building.id);
								},
								onKeyDown: (event) => {
									if (event.key === "Enter") openBuilding(building.id);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "pointer-events-none rounded-sm bg-ink px-1.5 py-0.5 text-xs font-medium whitespace-nowrap text-rail-fg",
									children: building.code
								}), active && edit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"data-ui": true,
									"aria-label": `${building.code} skalieren`,
									className: "absolute -right-1 -bottom-1 z-30 h-6 w-6 rounded-sm border-2 border-surface bg-accent",
									onPointerDown: (event) => {
										const start = {
											w: building.w,
											h: building.h
										};
										bindDrag(event, {
											onStart: beginGesture,
											onMove: (dx, dy) => {
												patch((c) => ({
													...c,
													buildings: c.buildings.map((b) => b.id === building.id ? {
														...b,
														w: clamp(snapValue(start.w + dx, true), 2, 100 - b.x),
														h: clamp(snapValue(start.h + dy, true), 2, 100 - b.y)
													} : b)
												}));
											},
											onEnd: () => endGesture()
										});
									},
									onClick: (event) => event.stopPropagation()
								})]
							}, building.id);
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pointer-events-none absolute inset-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pointer-events-auto absolute top-3 right-3 flex gap-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "icon",
								"aria-label": "Verkleinern",
								onClick: () => viewRef.current?.zoomBy(.85),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomOut, { size: 18 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								className: "min-w-16 tabular-nums",
								onClick: () => viewRef.current?.fit(),
								children: [zoomLabel, "%"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "icon",
								"aria-label": "Vergrößern",
								onClick: () => viewRef.current?.zoomBy(1.18),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { size: 18 })
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pointer-events-none absolute bottom-3 left-3 hidden items-center gap-3 rounded-sm bg-surface/90 px-2 py-1 text-xs text-muted md:flex",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "inline-block h-3 w-3 border-2 border-ok bg-ok-soft" }), " Etagen angelegt"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Scrollen zoomt · Ziehen verschiebt" })]
					})]
				})]
			}),
			edit && selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildingEditor, {
				building: selected,
				onOpen: () => openBuilding(selected.id),
				onDelete: () => {
					commit((c) => ({
						...c,
						buildings: c.buildings.filter((b) => b.id !== selected.id)
					}));
					setSelectedId(null);
					toast.success(`${selected.code} entfernt`);
				}
			}, selected.id),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddBuildingDialog, {
				open: addOpen,
				onClose: () => setAddOpen(false),
				onCreate: addBuilding
			})
		]
	});
}
function BuildingEditor({ building, onOpen, onDelete }) {
	const { commit, campus } = useCampus();
	const [code, setCode] = (0, import_react.useState)(building.code);
	const [name, setName] = (0, import_react.useState)(building.name);
	const [ask, setAsk] = (0, import_react.useState)(false);
	const save = () => {
		const clean = code.trim();
		if (!/^[A-Za-z0-9.]{1,8}$/.test(clean)) {
			toast.error("Kürzel ungültig");
			setCode(building.code);
			return;
		}
		if (campus.buildings.some((b) => b.id !== building.id && b.code.toLowerCase() === clean.toLowerCase())) {
			toast.error("Dieses Kürzel gibt es schon");
			setCode(building.code);
			return;
		}
		commit((c) => ({
			...c,
			buildings: c.buildings.map((b) => b.id === building.id ? {
				...b,
				code: clean.toUpperCase(),
				name: name.trim()
			} : b)
		}));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-end gap-2 border-t border-line bg-surface px-3 py-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mb-1 block text-xs font-medium text-muted",
					children: "Kürzel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: code,
					onChange: (e) => setCode(e.target.value),
					onBlur: save,
					className: "h-11 w-24 rounded-sm border border-line bg-surface px-3 text-sm"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "min-w-40 flex-1 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mb-1 block text-xs font-medium text-muted",
					children: "Bezeichnung"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: name,
					onChange: (e) => setName(e.target.value),
					onBlur: save,
					placeholder: "z. B. Einkauf",
					className: "h-11 w-full rounded-sm border border-line bg-surface px-3 text-sm"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "primary",
				onClick: onOpen,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { size: 18 }), "Öffnen"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "danger",
				"aria-label": "Gebäude löschen",
				onClick: () => setAsk(true),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 18 })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
				open: ask,
				title: `${building.code} löschen?`,
				onClose: () => setAsk(false),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Alle Etagen, Tische und Zuordnungen in diesem Gebäude gehen verloren."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex justify-end gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setAsk(false),
						children: "Abbrechen"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "primary",
						onClick: () => {
							setAsk(false);
							onDelete();
						},
						children: "Löschen"
					})]
				})]
			})
		]
	});
}
function AddBuildingDialog({ open, onClose, onCreate }) {
	const [code, setCode] = (0, import_react.useState)("");
	const [name, setName] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		open,
		title: "Gebäude hinzufügen",
		onClose: () => {
			setCode("");
			setName("");
			onClose();
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "grid gap-3",
			onSubmit: (event) => {
				event.preventDefault();
				if (onCreate(code, name)) {
					setCode("");
					setName("");
					onClose();
				}
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Kürzel",
					value: code,
					onChange: (e) => setCode(e.target.value),
					placeholder: "G6",
					autoFocus: true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Bezeichnung",
					value: name,
					onChange: (e) => setName(e.target.value),
					placeholder: "Optional, z. B. Lager"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-1 flex justify-end gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						onClick: onClose,
						children: "Abbrechen"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						variant: "primary",
						children: "Anlegen"
					})]
				})
			]
		})
	});
}
var WORLD_W = 1200;
var WORLD_H = 800;
var FLOOR_NAMES = [
	"Erdgeschoss",
	"1. Obergeschoss",
	"2. Obergeschoss",
	"Keller"
];
function Studio() {
	const { campus, buildingId, floorId, focusId, setFloorId, setFocusId, closeBuilding, commit, patch, beginGesture, endGesture, undo, redo, canUndo, canRedo } = useCampus();
	const building = campus.buildings.find((b) => b.id === buildingId) ?? null;
	const floor = building?.floors.find((f) => f.id === floorId) ?? building?.floors[0] ?? null;
	const [selected, setSelected] = (0, import_react.useState)([]);
	const [tool, setTool] = (0, import_react.useState)("select");
	const [snap, setSnap] = (0, import_react.useState)(true);
	const [multi, setMulti] = (0, import_react.useState)(false);
	const [zoomLabel, setZoomLabel] = (0, import_react.useState)(100);
	const [addFloorOpen, setAddFloorOpen] = (0, import_react.useState)(false);
	const [confirmDelete, setConfirmDelete] = (0, import_react.useState)(false);
	const viewRef = (0, import_react.useRef)(null);
	const movedRef = (0, import_react.useRef)(false);
	const selectedRef = (0, import_react.useRef)(selected);
	const toolRef = (0, import_react.useRef)(tool);
	const multiRef = (0, import_react.useRef)(multi);
	const snapRef = (0, import_react.useRef)(snap);
	selectedRef.current = selected;
	toolRef.current = tool;
	multiRef.current = multi;
	snapRef.current = snap;
	(0, import_react.useEffect)(() => {
		setSelected((ids) => {
			const next = ids.filter((id) => floor?.items.some((item) => item.id === id));
			return next.length === ids.length ? ids : next;
		});
	}, [floor?.id]);
	(0, import_react.useEffect)(() => {
		if (!focusId || !floor?.items.some((item) => item.id === focusId)) return;
		setSelected([focusId]);
		setTool("select");
		setFocusId(null);
	}, [
		focusId,
		floor?.id,
		floor?.items,
		setFocusId
	]);
	(0, import_react.useEffect)(() => {
		const onKey = (event) => {
			if (event.target?.closest("input, textarea, select, [data-ui]")) return;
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
			const delta = {
				ArrowLeft: [-1, 0],
				ArrowRight: [1, 0],
				ArrowUp: [0, -1],
				ArrowDown: [0, 1]
			}[event.key];
			if (delta && ids.length) {
				event.preventDefault();
				const step = snapRef.current ? 2 : 1;
				commit((c) => mapFloor(c, building.id, floor.id, (f) => ({
					...f,
					items: f.items.map((item) => ids.includes(item.id) ? {
						...item,
						x: clamp(item.x + delta[0] * step, 0, 100 - item.w),
						y: clamp(item.y + delta[1] * step, 0, 100 - item.h)
					} : item)
				})));
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	});
	if (!building) return null;
	const selectedItems = floor?.items.filter((item) => selected.includes(item.id)) ?? [];
	function place(kind, x, y) {
		if (!building || !floor) return;
		if (x < 0 || y < 0 || x > 100 || y > 100) return;
		const item = makeItem(floor.items, kind, x, y);
		commit((c) => mapFloor(c, building.id, floor.id, (f) => ({
			...f,
			items: [...f.items, item]
		})));
		setSelected([item.id]);
		setTool("select");
	}
	function removeIds(ids) {
		if (!building || !floor || !ids.length) return;
		commit((c) => mapFloor(c, building.id, floor.id, (f) => ({
			...f,
			items: f.items.filter((item) => !ids.includes(item.id))
		})));
		setSelected([]);
	}
	function duplicateIds(ids) {
		if (!building || !floor || !ids.length) return;
		const copies = floor.items.filter((item) => ids.includes(item.id)).map(duplicated);
		commit((c) => mapFloor(c, building.id, floor.id, (f) => ({
			...f,
			items: [...f.items, ...copies]
		})));
		setSelected(copies.map((item) => item.id));
		toast.success(copies.length === 1 ? "Kopiert" : `${copies.length} kopiert`);
	}
	function align(mode) {
		if (!building || !floor) return;
		commit((c) => mapFloor(c, building.id, floor.id, (f) => ({
			...f,
			items: alignItems(f.items, selectedRef.current, mode)
		})));
	}
	function updateItem(id, recipe) {
		if (!building || !floor) return;
		commit((c) => mapFloor(c, building.id, floor.id, (f) => ({
			...f,
			items: f.items.map((item) => item.id === id ? recipe(item) : item)
		})));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full min-h-0 flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-center gap-2 border-b border-line px-2 py-2 md:px-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon",
						onClick: closeBuilding,
						"aria-label": "Zum Lageplan",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 18 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "truncate text-lg font-semibold leading-tight",
							children: building.code
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							"aria-label": "Bezeichnung des Gebäudes",
							defaultValue: building.name,
							placeholder: "Bezeichnung",
							className: "w-full truncate bg-transparent text-sm text-muted outline-none",
							onBlur: (event) => {
								const name = event.target.value.trim();
								if (name === building.name) return;
								commit((c) => mapBuilding(c, building.id, (b) => ({
									...b,
									name
								})));
							}
						}, `${building.id}-${building.name}`)]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "primary",
						onClick: () => setAddFloorOpen(true),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 18 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden sm:inline",
							children: "Etage"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2 overflow-x-auto border-b border-line px-3 py-2 lg:hidden",
				children: [building.floors.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setFloorId(entry.id),
					className: `h-10 shrink-0 rounded-sm px-3 text-sm font-medium ${floor?.id === entry.id ? "bg-ink text-rail-fg" : "border border-line bg-surface"}`,
					children: entry.name
				}, entry.id)), !building.floors.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "self-center text-sm text-muted",
					children: "Noch keine Etage"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-h-0 flex-1 flex-col lg:flex-row",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
						className: "hidden w-52 shrink-0 flex-col border-r border-line bg-surface lg:flex",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "border-b border-line px-3 py-3 text-sm font-medium",
							children: "Etagen"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-h-0 flex-1 overflow-auto p-2",
							children: [building.floors.map((entry, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: floor?.id === entry.id ? "rounded-sm bg-bg" : "",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setFloorId(entry.id),
									className: "w-full px-2 py-2 text-left",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-sm font-medium",
										children: entry.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs text-muted",
										children: [entry.items.filter((item) => item.kind === "desk").length, " Tische"]
									})]
								}), floor?.id === entry.id && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-1 px-1 pb-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "icon",
										"aria-label": "Etage nach oben",
										onClick: () => commit((c) => mapBuilding(c, building.id, (b) => ({
											...b,
											floors: moveInList(b.floors, index, -1)
										}))),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs",
											children: "↑"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "icon",
										"aria-label": "Etage nach unten",
										onClick: () => commit((c) => mapBuilding(c, building.id, (b) => ({
											...b,
											floors: moveInList(b.floors, index, 1)
										}))),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs",
											children: "↓"
										})
									})]
								})]
							}, entry.id)), !building.floors.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "px-2 py-3 text-sm text-muted",
								children: "Legen Sie die erste Etage an."
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex min-h-0 min-w-0 flex-1 flex-col",
						children: floor ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 border-b border-line px-3 py-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										"aria-label": "Name der Etage",
										defaultValue: floor.name,
										className: "h-11 min-w-0 flex-1 rounded-sm border border-line bg-surface px-3 text-sm font-medium",
										onBlur: (event) => {
											const name = event.target.value.trim();
											if (!name || name === floor.name) return;
											commit((c) => mapFloor(c, building.id, floor.id, (f) => ({
												...f,
												name
											})));
										}
									}, floor.id + floor.name),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "icon",
										"aria-label": "Etage duplizieren",
										onClick: () => {
											const copy = cloneFloor(floor, `${floor.name} Kopie`);
											commit((c) => mapBuilding(c, building.id, (b) => ({
												...b,
												floors: [...b.floors, copy]
											})));
											setFloorId(copy.id);
											toast.success("Etage dupliziert");
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { size: 16 })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "icon",
										variant: "danger",
										"aria-label": "Etage löschen",
										onClick: () => setConfirmDelete(true),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 16 })
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-1 overflow-x-auto border-b border-line px-2 py-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolButton, {
										active: tool === "select",
										label: "Wählen",
										onClick: () => setTool("select"),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MousePointer2, { size: 16 })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolButton, {
										active: tool === "desk",
										label: "Tisch",
										onClick: () => setTool("desk"),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { size: 16 })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolButton, {
										active: tool === "room",
										label: "Raum",
										onClick: () => setTool("room"),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DoorOpen, { size: 16 })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolButton, {
										active: tool === "zone",
										label: "Bereich",
										onClick: () => setTool("zone"),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { size: 16 })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolButton, {
										active: snap,
										label: "Raster",
										onClick: () => setSnap((v) => !v),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-medium",
											children: "#"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolButton, {
										active: multi,
										label: "Mehrfach",
										onClick: () => setMulti((v) => !v),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-medium",
											children: "+"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "icon",
										"aria-label": "Rückgängig",
										disabled: !canUndo,
										onClick: undo,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Undo2, { size: 16 })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "icon",
										"aria-label": "Wiederholen",
										disabled: !canRedo,
										onClick: redo,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Redo2, { size: 16 })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "icon",
										"aria-label": "Auswahl kopieren",
										disabled: !selected.length,
										onClick: () => duplicateIds(selected),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { size: 16 })
									}),
									selected.length > 1 && [
										[
											"left",
											AlignLeft,
											"Links"
										],
										[
											"hcenter",
											AlignCenterHorizontal,
											"Horizontal mittig"
										],
										[
											"right",
											AlignRight,
											"Rechts"
										],
										[
											"top",
											AlignStartVertical,
											"Oben"
										],
										[
											"vcenter",
											AlignCenterVertical,
											"Vertikal mittig"
										],
										[
											"bottom",
											AlignEndVertical,
											"Unten"
										]
									].map(([mode, Icon, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "icon",
										"aria-label": label,
										onClick: () => align(mode),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 16 })
									}, mode))
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative min-h-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Viewport, {
									ref: viewRef,
									worldW: WORLD_W,
									worldH: WORLD_H,
									fitKey: floor.id,
									className: "h-full w-full",
									onZoom: (z) => setZoomLabel(Math.round(z * 100)),
									onTap: (point) => {
										if (tool === "select") setSelected([]);
										else place(tool, point.x, point.y);
									},
									onMarquee: (rect) => {
										if (!floor) return;
										setSelected(floor.items.filter((item) => item.kind !== "zone" && intersects(item, rect)).map((item) => item.id));
									},
									children: floor.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlanItem, {
										item,
										zoom: zoomLabel / 100 || 1,
										selected: selected.includes(item.id),
										onPointerDown: (event) => {
											const activeTool = toolRef.current;
											if (activeTool !== "select") {
												if (item.kind === "zone" && activeTool !== "zone") {
													const point = clientToPercent(event.currentTarget, event.clientX, event.clientY);
													event.stopPropagation();
													event.preventDefault();
													if (point) place(activeTool, point.x, point.y);
													return;
												}
												setTool("select");
											}
											const coarse = typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;
											const already = selectedRef.current.includes(item.id);
											const extend = event.shiftKey || event.metaKey || event.ctrlKey || multiRef.current;
											if (!already && !extend && coarse) {
												event.stopPropagation();
												const sx = event.clientX;
												const sy = event.clientY;
												let moved = false;
												let lx = sx;
												let ly = sy;
												const move = (ev) => {
													if (Math.hypot(ev.clientX - sx, ev.clientY - sy) > 5) moved = true;
													viewRef.current?.panBy(ev.clientX - lx, ev.clientY - ly);
													lx = ev.clientX;
													ly = ev.clientY;
												};
												const up = () => {
													window.removeEventListener("pointermove", move);
													window.removeEventListener("pointerup", up);
													if (!moved) setSelected(extend ? toggleId(selectedRef.current, item.id) : [item.id]);
												};
												window.addEventListener("pointermove", move);
												window.addEventListener("pointerup", up);
												return;
											}
											const ids = extend ? toggleId(selectedRef.current, item.id) : already ? selectedRef.current : [item.id];
											if (!ids.includes(item.id)) {
												event.stopPropagation();
												setSelected(ids);
												return;
											}
											setSelected(ids);
											const starts = new Map(floor.items.filter((row) => ids.includes(row.id)).map((row) => [row.id, {
												x: row.x,
												y: row.y
											}]));
											bindDrag(event, {
												onStart: beginGesture,
												onMove: (dx, dy) => {
													patch((c) => mapFloor(c, building.id, floor.id, (f) => ({
														...f,
														items: f.items.map((row) => {
															const start = starts.get(row.id);
															if (!start) return row;
															return {
																...row,
																x: clamp(snapValue(start.x + dx, snapRef.current), 0, 100 - row.w),
																y: clamp(snapValue(start.y + dy, snapRef.current), 0, 100 - row.h)
															};
														})
													})));
												},
												onEnd: (moved) => {
													movedRef.current = moved;
													endGesture();
												}
											});
										},
										onClick: (event) => {
											event.stopPropagation();
											if (movedRef.current) {
												movedRef.current = false;
												return;
											}
										},
										onResize: (event) => {
											const start = {
												w: item.w,
												h: item.h
											};
											bindDrag(event, {
												onStart: beginGesture,
												onMove: (dx, dy) => {
													patch((c) => mapFloor(c, building.id, floor.id, (f) => ({
														...f,
														items: f.items.map((row) => row.id === item.id ? {
															...row,
															w: clamp(snapValue(start.w + dx, snapRef.current), 4, 100 - row.x),
															h: clamp(snapValue(start.h + dy, snapRef.current), 4, 100 - row.y)
														} : row)
													})));
												},
												onEnd: () => endGesture()
											});
										}
									}, item.id))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pointer-events-none absolute inset-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "pointer-events-auto absolute top-3 right-3 flex gap-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "icon",
												"aria-label": "Verkleinern",
												onClick: () => viewRef.current?.zoomBy(.85),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomOut, { size: 18 })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												className: "min-w-16 tabular-nums",
												onClick: () => viewRef.current?.fit(),
												children: [zoomLabel, "%"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "icon",
												"aria-label": "Vergrößern",
												onClick: () => viewRef.current?.zoomBy(1.18),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { size: 18 })
											})
										]
									}), tool !== "select" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "pointer-events-none absolute bottom-3 left-3 rounded-sm bg-surface/90 px-2 py-1 text-xs text-muted",
										children: [
											"Auf den Plan tippen, um ",
											tool === "desk" ? "einen Tisch" : tool === "room" ? "einen Raum" : "einen Bereich",
											" zu setzen"
										]
									})]
								})]
							})
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid flex-1 place-items-center px-6 text-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-medium",
									children: "Noch keine Etage"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-muted",
									children: "Jede Ebene bekommt eigene Tische, Räume und Bereiche."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									className: "mt-4",
									variant: "primary",
									onClick: () => setAddFloorOpen(true),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 18 }), " Etage anlegen"]
								})
							] })
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
						className: `overflow-auto border-line bg-surface ${selectedItems.length ? "max-h-[46%] border-t lg:max-h-none lg:w-80 lg:shrink-0 lg:border-t-0 lg:border-l" : "hidden lg:block lg:w-80 lg:shrink-0 lg:border-l"}`,
						children: floor && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Inspector, {
							floor,
							items: selectedItems,
							onChange: (id, recipe) => updateItem(id, recipe),
							onDelete: () => removeIds(selected),
							onDuplicate: () => duplicateIds(selected),
							onAlign: align
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddFloorDialog, {
				open: addFloorOpen,
				existing: building.floors.map((entry) => entry.name),
				onClose: () => setAddFloorOpen(false),
				onCreate: (name) => {
					const next = {
						id: uid(),
						name,
						items: []
					};
					commit((c) => mapBuilding(c, building.id, (b) => ({
						...b,
						floors: [...b.floors, next]
					})));
					setFloorId(next.id);
					toast.success("Etage angelegt");
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
				open: confirmDelete,
				title: "Etage löschen?",
				onClose: () => setConfirmDelete(false),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Tische, Räume und Zuordnungen dieser Etage werden entfernt."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex justify-end gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setConfirmDelete(false),
						children: "Abbrechen"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "primary",
						onClick: () => {
							if (!floor) return;
							const remaining = building.floors.filter((entry) => entry.id !== floor.id);
							commit((c) => mapBuilding(c, building.id, (b) => ({
								...b,
								floors: remaining
							})));
							setFloorId(remaining[0]?.id ?? null);
							setConfirmDelete(false);
							toast.success("Etage gelöscht");
						},
						children: "Löschen"
					})]
				})]
			})
		]
	});
}
function toggleId(ids, id) {
	return ids.includes(id) ? ids.filter((row) => row !== id) : [...ids, id];
}
function ToolButton({ active, label, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		"aria-pressed": active,
		onClick,
		className: `btn inline-flex h-11 shrink-0 items-center gap-1 rounded-sm px-2.5 text-sm font-medium ${active ? "bg-accent text-accent-ink" : "border border-line bg-surface text-ink"}`,
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })]
	});
}
function PlanItem({ item, selected, zoom, onPointerDown, onClick, onResize }) {
	const scale = Math.min(1.7, Math.max(.85, 1 / (zoom || 1)));
	const zone = item.kind === "zone";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-item": zone && !selected ? void 0 : "",
		role: "button",
		tabIndex: 0,
		"aria-pressed": selected,
		"aria-label": item.person?.name ? `${item.name}, ${item.person.name}` : item.name,
		onPointerDown: zone && !selected ? void 0 : onPointerDown,
		onClick,
		className: `absolute ${zone ? selected ? "z-10 border border-dashed border-accent bg-ink/5" : "pointer-events-none z-0 border border-dashed border-ink/20 bg-ink/5" : selected ? "z-30 border-2 border-accent bg-surface" : item.kind === "room" ? "z-20 border-2 border-ink bg-bg" : "z-20 border-2 border-ink bg-surface"}`,
		style: {
			left: `${item.x}%`,
			top: `${item.y}%`,
			width: `${item.w}%`,
			height: `${item.h}%`
		},
		children: [
			zone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"data-item": true,
				className: "pointer-events-auto absolute top-1 left-1 rounded-sm bg-surface px-1.5 py-0.5 text-xs font-medium",
				style: {
					transform: `scale(${scale})`,
					transformOrigin: "top left"
				},
				onPointerDown,
				onClick,
				children: item.name
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex h-full flex-col items-center justify-center text-center",
				style: { transform: `scale(${scale})` },
				children: [item.person?.name ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid h-6 min-w-6 place-items-center rounded-sm bg-ink px-1 text-xs font-medium text-rail-fg",
					children: initials(item.person.name)
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-muted",
					children: item.kind === "room" ? "Raum" : item.mode === "shared" ? "Flex" : "Frei"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "max-w-[90%] truncate text-xs font-medium",
					children: item.person?.name ? item.person.name.split(" ").slice(-1)[0] : item.name
				})]
			}),
			selected && !zone && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"data-ui": true,
				"aria-label": "Größe ändern",
				className: "absolute -right-1 -bottom-1 z-30 h-6 w-6 rounded-sm border-2 border-surface bg-accent",
				onPointerDown: onResize,
				onClick: (event) => event.stopPropagation()
			}),
			selected && zone && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"data-ui": true,
				"aria-label": "Bereich skalieren",
				className: "pointer-events-auto absolute -right-1 -bottom-1 z-30 h-6 w-6 rounded-sm border-2 border-surface bg-accent",
				onPointerDown: onResize,
				onClick: (event) => event.stopPropagation()
			})
		]
	});
}
function Inspector({ floor, items, onChange, onDelete, onDuplicate, onAlign }) {
	const desks = floor.items.filter((item) => item.kind === "desk");
	const taken = desks.filter((item) => item.person?.name).length;
	if (items.length !== 1) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-3 p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-semibold",
				children: items.length ? `${items.length} ausgewählt` : floor.name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [
					desks.length,
					" Tische · ",
					taken,
					" belegt · ",
					floor.items.filter((item) => item.kind === "room").length,
					" Räume"
				]
			})] }),
			items.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: () => onAlign("left"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlignLeft, { size: 16 }), " Links"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: () => onAlign("top"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlignStartVertical, { size: 16 }), " Oben"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: onDuplicate,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { size: 16 }), " Kopieren"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "danger",
						onClick: onDelete,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 16 }), " Löschen"]
					})
				]
			}),
			!items.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Tisch, Raum oder Bereich wählen und auf den Plan tippen. Auf dem Handy zuerst antippen, dann ziehen. Umschalt und Ziehen markiert mehrere."
			})
		]
	});
	const item = items[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemForm, {
		item,
		onChange: (recipe) => onChange(item.id, recipe),
		onDelete,
		onDuplicate
	}, item.id);
}
function ItemForm({ item, onChange, onDelete, onDuplicate }) {
	const [name, setName] = (0, import_react.useState)(item.name);
	const [who, setWho] = (0, import_react.useState)(item.person ?? emptyPerson());
	const kindLabel = item.kind === "desk" ? "Tisch" : item.kind === "room" ? "Raum" : "Bereich";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "grid gap-3 p-4",
		onSubmit: (event) => {
			event.preventDefault();
			onChange((current) => ({
				...current,
				name: name.trim() || current.name
			}));
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-semibold",
					children: kindLabel
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-muted",
					children: item.rotation ? `${item.rotation}°` : "0°"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Name",
				value: name,
				onChange: (event) => setName(event.target.value),
				onBlur: () => onChange((current) => ({
					...current,
					name: name.trim() || current.name
				}))
			}),
			item.kind === "desk" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mb-1 block text-xs font-medium text-muted",
					children: "Platzart"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					value: item.mode,
					className: "h-11 w-full rounded-sm border border-line bg-surface px-3 text-sm",
					onChange: (event) => onChange((current) => ({
						...current,
						mode: event.target.value === "shared" ? "shared" : "fixed"
					})),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "fixed",
						children: "Festplatz"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "shared",
						children: "Flexplatz"
					})]
				})]
			}),
			item.kind === "room" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Plätze",
				type: "number",
				min: 1,
				max: 40,
				defaultValue: item.capacity ?? 6,
				onBlur: (event) => {
					const capacity = clamp(Number(event.target.value) || 1, 1, 40);
					onChange((current) => ({
						...current,
						capacity
					}));
				}
			}),
			item.kind !== "zone" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
				className: "grid gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
						className: "text-xs font-medium text-muted",
						children: item.kind === "room" ? "Verantwortlich" : "Mitarbeiter"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Name",
						value: who.name,
						onChange: (event) => setWho({
							...who,
							name: event.target.value
						}),
						onBlur: () => onChange((current) => ({
							...current,
							person: cleanPerson(who)
						}))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "E-Mail",
						value: who.email,
						inputMode: "email",
						onChange: (event) => setWho({
							...who,
							email: event.target.value
						}),
						onBlur: () => onChange((current) => ({
							...current,
							person: cleanPerson(who)
						}))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Telefon",
						value: who.phone,
						inputMode: "tel",
						onChange: (event) => setWho({
							...who,
							phone: event.target.value
						}),
						onBlur: () => onChange((current) => ({
							...current,
							person: cleanPerson(who)
						}))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Team",
						value: who.team,
						onChange: (event) => setWho({
							...who,
							team: event.target.value
						}),
						onBlur: () => onChange((current) => ({
							...current,
							person: cleanPerson(who)
						}))
					}),
					item.person && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => {
							setWho(emptyPerson());
							onChange((current) => ({
								...current,
								person: null
							}));
						},
						children: "Zuordnung lösen"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "icon",
						"aria-label": "Nach links drehen",
						onClick: () => onChange((current) => rotated(current, -1)),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { size: 16 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "icon",
						"aria-label": "Nach rechts drehen",
						onClick: () => onChange((current) => rotated(current, 1)),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCw, { size: 16 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "icon",
						"aria-label": "Kleiner",
						onClick: () => onChange((current) => {
							const w = clamp(current.w * .85, 4, 80);
							const h = clamp(current.h * .85, 4, 80);
							return {
								...current,
								w,
								h
							};
						}),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomOut, { size: 16 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "icon",
						"aria-label": "Größer",
						onClick: () => onChange((current) => {
							const w = clamp(current.w * 1.15, 4, 100 - current.x);
							const h = clamp(current.h * 1.15, 4, 100 - current.y);
							return {
								...current,
								w,
								h
							};
						}),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { size: 16 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: onDuplicate,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { size: 16 }), " Kopie"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "danger",
						onClick: onDelete,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 16 }), " Löschen"]
					})
				]
			})
		]
	});
}
function AddFloorDialog({ open, existing, onClose, onCreate }) {
	const suggestion = FLOOR_NAMES.find((name) => !existing.includes(name)) ?? "Neue Etage";
	const [name, setName] = (0, import_react.useState)(suggestion);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		setName(FLOOR_NAMES.find((entry) => !existing.includes(entry)) ?? "Neue Etage");
	}, [open]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		open,
		title: "Etage hinzufügen",
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "grid gap-3",
			onSubmit: (event) => {
				event.preventDefault();
				const clean = name.trim();
				if (!clean) return;
				onCreate(clean);
				onClose();
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Name",
					value: name,
					onChange: (event) => setName(event.target.value),
					autoFocus: true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: FLOOR_NAMES.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "h-9 rounded-sm border border-line bg-bg px-2 text-sm",
						onClick: () => setName(entry),
						children: entry
					}, entry))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-end gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						onClick: onClose,
						children: "Abbrechen"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						variant: "primary",
						children: "Anlegen"
					})]
				})
			]
		})
	});
}
function PeopleDirectory() {
	const { campus, openBuilding } = useCampus();
	const [query, setQuery] = (0, import_react.useState)("");
	const [tab, setTab] = (0, import_react.useState)("people");
	const q = query.trim().toLowerCase();
	const people = (0, import_react.useMemo)(() => listPeople(campus), [campus]);
	const desks = (0, import_react.useMemo)(() => listDesks(campus), [campus]);
	const filteredPeople = people.filter((row) => `${row.person.name} ${row.person.email} ${row.person.phone} ${row.person.team} ${row.building.code} ${row.floor.name} ${row.item.name}`.toLowerCase().includes(q));
	const free = desks.filter((row) => !row.item.person?.name);
	const filteredFree = free.filter((row) => `${row.building.code} ${row.building.name} ${row.floor.name} ${row.item.name} ${row.item.mode}`.toLowerCase().includes(q));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-full overflow-auto",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex w-full max-w-3xl flex-col gap-4 px-4 py-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold tracking-tight",
					children: "Mitarbeiter"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						people.length,
						" zugeordnet · ",
						free.length,
						" freie Tische"
					]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: query,
					onChange: (e) => setQuery(e.target.value),
					placeholder: "Name, Telefon, Gebäude",
					className: "h-11 w-full rounded-sm border border-line bg-surface px-3 text-sm",
					"aria-label": "Mitarbeiter filtern"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-1 rounded-md bg-ink/5 p-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: `h-10 rounded-sm text-sm font-medium ${tab === "people" ? "bg-surface text-ink" : "text-muted"}`,
						onClick: () => setTab("people"),
						children: "Personen"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: `h-10 rounded-sm text-sm font-medium ${tab === "free" ? "bg-surface text-ink" : "text-muted"}`,
						onClick: () => setTab("free"),
						children: "Freie Plätze"
					})]
				}),
				tab === "people" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "grid gap-2",
					children: [filteredPeople.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => openBuilding(row.building.id, row.floor.id, row.item.id),
						className: "flex min-h-14 w-full items-center gap-3 rounded-md border border-line bg-surface px-3 py-2 text-left",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid h-10 w-10 shrink-0 place-items-center rounded-sm bg-ink text-sm font-medium text-rail-fg",
								children: initials(row.person.name)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block truncate font-medium",
									children: row.person.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "block truncate text-sm text-muted",
									children: [
										row.building.code,
										row.building.name ? ` ${row.building.name}` : "",
										" · ",
										row.floor.name,
										" · ",
										row.item.name
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocateFixed, {
								size: 18,
								className: "shrink-0 text-muted"
							})
						]
					}) }, row.item.id)), !filteredPeople.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, { text: "Niemand gefunden." })]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "grid gap-2",
					children: [filteredFree.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => openBuilding(row.building.id, row.floor.id, row.item.id),
						className: "flex min-h-14 w-full items-center gap-3 rounded-md border border-line bg-surface px-3 py-2 text-left",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "block font-medium",
								children: [
									row.building.code,
									" · ",
									row.item.name
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "block text-sm text-muted",
								children: [
									row.floor.name,
									" · ",
									row.item.mode === "shared" ? "Flexplatz" : "Festplatz"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocateFixed, {
							size: 18,
							className: "shrink-0 text-muted"
						})]
					}) }, row.item.id)), !filteredFree.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, { text: "Keine freien Tische." })]
				})
			]
		})
	});
}
function Empty({ text }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "py-8 text-center text-sm text-muted",
		children: text
	});
}
function CampusApp() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CampusProvider, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		theme: "light",
		position: "bottom-center"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {})] });
}
function Shell() {
	const { campus, view, setView, buildingId, closeBuilding, openBuilding, replaceCampus } = useCampus();
	const [query, setQuery] = (0, import_react.useState)("");
	const [searchOpen, setSearchOpen] = (0, import_react.useState)(false);
	const [resetOpen, setResetOpen] = (0, import_react.useState)(false);
	const fileRef = (0, import_react.useRef)(null);
	const menuRef = (0, import_react.useRef)(null);
	const stats = campusStats(campus);
	const hits = searchCampus(campus, query);
	const building = campus.buildings.find((entry) => entry.id === buildingId) ?? null;
	const showSearch = searchOpen || query.length > 0;
	const go = (hit) => {
		if (hit.type === "building") openBuilding(hit.building.id);
		if (hit.type === "floor") openBuilding(hit.building.id, hit.floor.id);
		if (hit.type === "item") openBuilding(hit.building.id, hit.floor.id, hit.item.id);
		setQuery("");
		setSearchOpen(false);
	};
	const exportFile = () => {
		const blob = new Blob([JSON.stringify(campus, null, 2)], { type: "application/json" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = "ziegler-campus.json";
		link.click();
		URL.revokeObjectURL(url);
		menuRef.current?.removeAttribute("open");
	};
	const title = building ? `${building.code}${building.name ? ` · ${building.name}` : ""}` : view === "people" ? "Mitarbeiter" : "Lageplan";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "safe-b flex h-dvh flex-col bg-bg text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-h-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "hidden w-52 shrink-0 flex-col bg-rail text-rail-fg md:flex",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 px-4 py-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid h-10 w-10 place-items-center rounded-sm bg-accent text-accent-ink",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { size: 20 })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm font-semibold tracking-tight",
								children: "ZIEGLER"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-rail-fg/70",
								children: "Campus Giengen"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							className: "grid gap-1 px-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RailButton, {
								active: !building && view === "map",
								onClick: () => {
									closeBuilding();
									setView("map");
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Map$1, { size: 18 }), " Lageplan"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RailButton, {
								active: !building && view === "people",
								onClick: () => {
									closeBuilding();
									setView("people");
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 18 }), " Personen"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-auto grid gap-2 px-4 py-4 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "Gebäude",
									value: stats.buildings
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "Etagen",
									value: stats.floors
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "Tische",
									value: stats.desks
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "Belegt",
									value: `${stats.occupancy}%`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "pt-2 text-xs text-rail-fg/60",
									children: "Automatisch gespeichert"
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-w-0 flex-1 flex-col",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "z-30 border-b border-line bg-surface",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 px-3 py-2 md:px-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted",
											children: "Albert Ziegler GmbH"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
											className: "truncate text-base font-semibold tracking-tight md:text-lg",
											children: title
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative hidden w-80 md:block",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchField, {
											query,
											setQuery
										}), query && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HitList, {
											hits,
											onPick: go
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "icon",
										className: "md:hidden",
										"aria-label": showSearch ? "Suche schließen" : "Suchen",
										onClick: () => {
											setSearchOpen((open) => !open);
											if (searchOpen) setQuery("");
										},
										children: showSearch ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 18 })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
										ref: menuRef,
										className: "relative",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
											className: "flex h-11 items-center rounded-sm border border-line bg-surface px-3 text-sm font-medium",
											children: "Daten"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "shadow-panel absolute right-0 z-40 mt-1 w-52 rounded-md border border-line bg-surface p-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuButton, {
													onClick: exportFile,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 16 }), " Export"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuButton, {
													onClick: () => {
														fileRef.current?.click();
														menuRef.current?.removeAttribute("open");
													},
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { size: 16 }), " Import"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuButton, {
													onClick: () => {
														setResetOpen(true);
														menuRef.current?.removeAttribute("open");
													},
													children: "Beispiel laden"
												})
											]
										})]
									})
								]
							}),
							showSearch && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative px-3 pb-3 md:hidden",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchField, {
									query,
									setQuery,
									autoFocus: true
								}), query && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HitList, {
									hits,
									onPick: go
								})]
							}),
							!building && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-1 px-3 pb-3 md:hidden",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: `h-10 rounded-sm text-sm font-medium ${view === "map" ? "bg-ink text-rail-fg" : "bg-bg text-muted"}`,
									onClick: () => setView("map"),
									children: "Lageplan"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: `h-10 rounded-sm text-sm font-medium ${view === "people" ? "bg-ink text-rail-fg" : "bg-bg text-muted"}`,
									onClick: () => setView("people"),
									children: "Personen"
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative min-h-0 flex-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute inset-0",
							children: building ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Studio, {}) : view === "people" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PeopleDirectory, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteMap, {})
						})
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: fileRef,
				type: "file",
				accept: "application/json,.json",
				className: "hidden",
				onChange: (event) => {
					const file = event.target.files?.[0];
					event.target.value = "";
					if (!file) return;
					file.text().then((text) => {
						try {
							const parsed = JSON.parse(text);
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
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
				open: resetOpen,
				title: "Beispieldaten laden?",
				onClose: () => setResetOpen(false),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Der aktuelle Plan auf diesem Gerät wird ersetzt."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex justify-end gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setResetOpen(false),
						children: "Abbrechen"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "primary",
						onClick: () => {
							replaceCampus(seedCampus());
							setResetOpen(false);
							toast.success("Beispielplan geladen");
						},
						children: "Laden"
					})]
				})]
			})
		]
	});
}
function SearchField({ query, setQuery, autoFocus }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
			size: 16,
			className: "absolute top-3.5 left-3 text-muted"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			value: query,
			autoFocus,
			onChange: (event) => setQuery(event.target.value),
			placeholder: "Person, Telefon, Gebäude",
			"aria-label": "Campus durchsuchen",
			className: "h-11 w-full rounded-sm border border-line bg-bg pr-3 pl-9 text-sm"
		})]
	});
}
function HitList({ hits, onPick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "shadow-panel absolute right-0 left-0 z-40 mt-1 max-h-80 overflow-auto rounded-md border border-line bg-surface p-1",
		onMouseDown: (event) => event.preventDefault(),
		children: hits.length ? hits.map((hit, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => onPick(hit),
			className: "block w-full rounded-sm px-3 py-2 text-left hover:bg-bg",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "block text-sm font-medium",
				children: [
					hit.type === "building" && `Gebäude ${hit.building.code}`,
					hit.type === "floor" && hit.floor.name,
					hit.type === "item" && (hit.item.person?.name || hit.item.name)
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "block text-xs text-muted",
				children: [
					hit.type === "building" && (hit.building.name || "Lageplan"),
					hit.type === "floor" && `${hit.building.code} · Etage`,
					hit.type === "item" && `${hit.building.code} · ${hit.floor.name} · ${hit.item.name}`
				]
			})]
		}, index)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-3 py-3 text-sm text-muted",
			children: "Keine Treffer"
		})
	});
}
function RailButton({ active, children, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: `flex h-11 items-center gap-2 rounded-sm px-3 text-left text-sm font-medium ${active ? "bg-accent text-accent-ink" : "text-rail-fg/80"}`,
		children
	});
}
function Stat({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between text-rail-fg/80",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-medium text-rail-fg tabular-nums",
			children: value
		})]
	});
}
function MenuButton({ children, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: "flex h-11 w-full items-center gap-2 rounded-sm px-2 text-left text-sm",
		children
	});
}
var SplitComponent = CampusApp;
//#endregion
export { SplitComponent as component };
