import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { persistCampus, resolvePersistedCampus, seedCampus, type Campus } from "@/lib/campus";

type View = "map" | "people";

type Store = {
  campus: Campus;
  ready: boolean;
  storageBlocked: boolean;
  canUndo: boolean;
  canRedo: boolean;
  commit: (recipe: (campus: Campus) => Campus) => void;
  patch: (recipe: (campus: Campus) => Campus) => void;
  beginGesture: () => void;
  endGesture: () => void;
  undo: () => void;
  redo: () => void;
  replaceCampus: (campus: Campus) => void;
  view: View;
  setView: (view: View) => void;
  buildingId: string | null;
  floorId: string | null;
  focusId: string | null;
  openBuilding: (id: string, floorId?: string | null, focusId?: string | null) => void;
  closeBuilding: () => void;
  setFloorId: (id: string | null) => void;
  setFocusId: (id: string | null) => void;
};

const Ctx = createContext<Store | null>(null);

export function CampusProvider({ children }: { children: ReactNode }) {
  const [campus, setCampus] = useState<Campus>(seedCampus);
  const [ready, setReady] = useState(false);
  const [storageBlocked, setStorageBlocked] = useState(false);
  const [tick, setTick] = useState(0);
  const [view, setView] = useState<View>("map");
  const [buildingId, setBuildingId] = useState<string | null>(null);
  const [floorId, setFloorId] = useState<string | null>(null);
  const [focusId, setFocusId] = useState<string | null>(null);
  const campusRef = useRef(campus);
  const past = useRef<Campus[]>([]);
  const future = useRef<Campus[]>([]);
  const gestureBase = useRef<Campus | null>(null);
  campusRef.current = campus;

  useEffect(() => {
    setCampus(resolvePersistedCampus());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    setStorageBlocked(!persistCampus(campus));
  }, [campus, ready]);

  const bump = () => setTick((t) => t + 1);

  const commit = (recipe: (campus: Campus) => Campus) => {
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

  const patch = (recipe: (campus: Campus) => Campus) => {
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

  const replaceCampus = (next: Campus) => {
    past.current = [];
    future.current = [];
    setCampus(next);
    setBuildingId(null);
    setFloorId(null);
    setFocusId(null);
    setView("map");
    bump();
  };

  const openBuilding = (id: string, nextFloor?: string | null, nextFocus?: string | null) => {
    const building = campusRef.current.buildings.find((b) => b.id === id);
    setBuildingId(id);
    setFloorId(nextFloor === undefined ? (building?.floors[0]?.id ?? null) : nextFloor);
    setFocusId(nextFocus ?? null);
    setView("map");
  };

  const value = useMemo<Store>(
    () => ({
      campus,
      ready,
      storageBlocked,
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
      setFocusId,
    }),
    // tick refreshes undo flags after ref mutations
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [campus, ready, storageBlocked, tick, view, buildingId, floorId, focusId],
  );

  if (!ready) {
    return (
      <div className="grid h-dvh place-items-center bg-bg text-sm text-muted">
        Lageplan wird geladen
      </div>
    );
  }

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCampus(): Store {
  const store = useContext(Ctx);
  if (!store) throw new Error("useCampus außerhalb des Campus");
  return store;
}
