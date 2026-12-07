import { useEffect, useState } from "react";
import { Palette, X } from "lucide-react";

const STYLES = [
  { id: "slate", label: "灰蓝" },
  { id: "blueprint", label: "蓝图" },
  { id: "warm", label: "暖纸" },
  { id: "dark", label: "深色" },
] as const;

type BgStyleId = (typeof STYLES)[number]["id"];

export function BgStyleSwitcher() {
  const [styleId, setStyleId] = useState<BgStyleId>("slate");
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("campus-bg-style") as BgStyleId | null;
      if (saved && STYLES.some((style) => style.id === saved)) setStyleId(saved);
    } catch {
      // A file opened from disk may not have browser storage enabled.
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-bg-style", styleId);
    try {
      window.localStorage.setItem("campus-bg-style", styleId);
    } catch {
      // Theme selection still works for the open file.
    }
  }, [styleId]);

  return (
    <div className="fixed right-3 bottom-3 z-50 flex items-center gap-1 rounded-lg border border-line bg-surface p-1 shadow-panel">
      {expanded ? (
        <>
          <span className="px-1.5 text-xs text-muted">背景</span>
          {STYLES.map((style) => (
            <button
              key={style.id}
              type="button"
              aria-pressed={styleId === style.id}
              onClick={() => setStyleId(style.id)}
              className={`h-8 rounded px-2 text-xs font-medium transition-colors ${styleId === style.id ? "bg-accent text-accent-ink" : "text-ink hover:bg-bg"}`}
            >
              {style.label}
            </button>
          ))}
          <button
            type="button"
            aria-label="收起背景设置"
            onClick={() => setExpanded(false)}
            className="grid h-8 w-8 place-items-center rounded text-muted hover:bg-bg"
          >
            <X size={15} />
          </button>
        </>
      ) : (
        <button
          type="button"
          aria-label="展开背景设置"
          aria-expanded={false}
          title="背景设置"
          onClick={() => setExpanded(true)}
          className="grid h-9 w-9 place-items-center rounded text-muted hover:bg-bg"
        >
          <Palette size={17} />
        </button>
      )}
    </div>
  );
}
