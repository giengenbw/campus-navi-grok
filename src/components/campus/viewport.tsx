import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { clsx } from "clsx";
import { clamp } from "@/lib/campus";

export type ViewportHandle = {
  fit: () => void;
  zoomBy: (factor: number) => void;
  panBy: (dx: number, dy: number) => void;
};

type RectPct = { x: number; y: number; w: number; h: number };

export function clientToPercent(el: Element, clientX: number, clientY: number) {
  const world = el.closest("[data-world]") as HTMLElement | null;
  if (!world) return null;
  const rect = world.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return null;
  return {
    x: ((clientX - rect.left) / rect.width) * 100,
    y: ((clientY - rect.top) / rect.height) * 100,
  };
}

export function bindDrag(
  event: ReactPointerEvent,
  handlers: {
    onStart?: () => void;
    onMove: (dx: number, dy: number) => void;
    onEnd?: (moved: boolean) => void;
  },
) {
  if (event.button !== 0) return;
  event.stopPropagation();
  event.preventDefault();
  const world = (event.currentTarget as HTMLElement).closest("[data-world]") as HTMLElement | null;
  if (!world) return;
  const rect = world.getBoundingClientRect();
  const sx = event.clientX;
  const sy = event.clientY;
  let started = false;
  const move = (ev: PointerEvent) => {
    if (!started) {
      if (Math.hypot(ev.clientX - sx, ev.clientY - sy) < 4) return;
      started = true;
      handlers.onStart?.();
    }
    handlers.onMove(((ev.clientX - sx) / rect.width) * 100, ((ev.clientY - sy) / rect.height) * 100);
  };
  const up = () => {
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", up);
    handlers.onEnd?.(started);
  };
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", up);
}

type ViewportProps = {
  worldW: number;
  worldH: number;
  fitKey?: string;
  className?: string;
  onTap?: (point: { x: number; y: number }) => void;
  onMarquee?: (rect: RectPct) => void;
  onZoom?: (zoom: number) => void;
  children: ReactNode;
};

export const Viewport = forwardRef<ViewportHandle, ViewportProps>(function Viewport(
  { worldW, worldH, fitKey, className, onTap, onMarquee, onZoom, children },
  ref,
) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [fitted, setFitted] = useState(false);
  const [band, setBand] = useState<RectPct | null>(null);
  const zoomRef = useRef(zoom);
  const panRef = useRef(pan);
  const userAdjusted = useRef(false);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef<{
    mode: "pending" | "pan" | "marquee" | "pinch";
    x: number;
    y: number;
    shift: boolean;
    origin: { x: number; y: number };
    pinch: { dist: number; zoom: number; worldX: number; worldY: number } | null;
    band: { x: number; y: number; w: number; h: number } | null;
  } | null>(null);
  zoomRef.current = zoom;
  panRef.current = pan;

  const fit = () => {
    const el = hostRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width < 20 || rect.height < 20) return;
    const next = Math.min(rect.width / worldW, rect.height / worldH) * 0.94;
    userAdjusted.current = false;
    setZoom(next);
    setPan({ x: (rect.width - worldW * next) / 2, y: (rect.height - worldH * next) / 2 });
    setFitted(true);
  };

  const zoomBy = (factor: number) => {
    const el = hostRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const z = zoomRef.current;
    const next = clamp(z * factor, 0.25, 5);
    const worldX = (cx - panRef.current.x) / z;
    const worldY = (cy - panRef.current.y) / z;
    userAdjusted.current = true;
    setZoom(next);
    setPan({ x: cx - worldX * next, y: cy - worldY * next });
  };

  const panBy = (dx: number, dy: number) => {
    userAdjusted.current = true;
    setPan((current) => ({ x: current.x + dx, y: current.y + dy }));
  };

  useImperativeHandle(ref, () => ({ fit, zoomBy, panBy }));

  useEffect(() => {
    onZoom?.(zoom);
  }, [zoom, onZoom]);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    fit();
    const observer = new ResizeObserver(() => {
      if (!userAdjusted.current) fit();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [worldW, worldH, fitKey]);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const rect = el.getBoundingClientRect();
      const z = zoomRef.current;
      const current = panRef.current;
      const next = clamp(z * Math.exp(-event.deltaY * 0.0014), 0.25, 5);
      const px = event.clientX - rect.left;
      const py = event.clientY - rect.top;
      userAdjusted.current = true;
      setZoom(next);
      setPan({ x: px - worldX(px, current.x, z) * next, y: py - worldY(py, current.y, z) * next });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const toWorld = (clientX: number, clientY: number) => {
    const rect = hostRef.current!.getBoundingClientRect();
    const z = zoomRef.current;
    const current = panRef.current;
    return {
      x: (clientX - rect.left - current.x) / z,
      y: (clientY - rect.top - current.y) / z,
    };
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.button !== 1) return;
    const target = event.target as HTMLElement;
    if (target.closest("[data-item],[data-ui]")) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.current.size === 1) {
      gesture.current = {
        mode: "pending",
        x: event.clientX,
        y: event.clientY,
        shift: event.shiftKey,
        origin: { ...panRef.current },
        pinch: null,
        band: null,
      };
    } else if (pointers.current.size >= 2 && gesture.current) {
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
        worldY: (py - panRef.current.y) / z,
      };
      gesture.current.band = null;
      setBand(null);
    }
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(event.pointerId)) return;
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const current = gesture.current;
    if (!current) return;
    if (pointers.current.size >= 2 && current.pinch) {
      const [a, b] = [...pointers.current.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      const rect = event.currentTarget.getBoundingClientRect();
      const px = (a.x + b.x) / 2 - rect.left;
      const py = (a.y + b.y) / 2 - rect.top;
      const next = clamp(current.pinch.zoom * (dist / current.pinch.dist), 0.25, 5);
      userAdjusted.current = true;
      setZoom(next);
      setPan({ x: px - current.pinch.worldX * next, y: py - current.pinch.worldY * next });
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
        y: current.origin.y + event.clientY - current.y,
      });
    } else if (current.mode === "marquee") {
      const a = toWorld(current.x, current.y);
      const b = toWorld(event.clientX, event.clientY);
      const next = {
        x: Math.min(a.x, b.x),
        y: Math.min(a.y, b.y),
        w: Math.abs(b.x - a.x),
        h: Math.abs(b.y - a.y),
      };
      current.band = next;
      setBand(next);
    }
  };

  const endPointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(event.pointerId)) return;
    pointers.current.delete(event.pointerId);
    const current = gesture.current;
    if (!current) return;
    if (pointers.current.size === 0) {
      if (current.mode === "pending") {
        const world = toWorld(current.x, current.y);
        onTap?.({ x: (world.x / worldW) * 100, y: (world.y / worldH) * 100 });
      } else if (current.mode === "marquee" && current.band) {
        const rect = current.band;
        onMarquee?.({
          x: (rect.x / worldW) * 100,
          y: (rect.y / worldH) * 100,
          w: (rect.w / worldW) * 100,
          h: (rect.h / worldH) * 100,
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

  return (
    <div
      ref={hostRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endPointer}
      onPointerCancel={endPointer}
      className={clsx("relative overflow-hidden bg-bg touch-none", className)}
      style={{ opacity: fitted ? 1 : 0 }}
    >
      <div
        data-world
        className="absolute top-0 left-0 border border-line-strong bg-surface"
        style={{
          width: worldW,
          height: worldH,
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transformOrigin: "0 0",
          backgroundImage:
            "linear-gradient(to right, var(--color-line) 1px, transparent 1px), linear-gradient(to bottom, var(--color-line) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      >
        {children}
        {band && (
          <div
            className="pointer-events-none absolute border-2 border-accent bg-accent/10"
            style={{ left: band.x, top: band.y, width: band.w, height: band.h }}
          />
        )}
      </div>
    </div>
  );
});

function worldX(px: number, panX: number, zoom: number) {
  return (px - panX) / zoom;
}
function worldY(py: number, panY: number, zoom: number) {
  return (py - panY) / zoom;
}
