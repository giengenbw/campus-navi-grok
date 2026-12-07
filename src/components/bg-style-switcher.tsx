import { useEffect, useState } from "react";

const STYLES = [
  { id: "slate", label: "灰蓝" },
  { id: "blueprint", label: "蓝图" },
  { id: "warm", label: "暖纸" },
  { id: "dark", label: "深色" },
] as const;

type BgStyleId = (typeof STYLES)[number]["id"];

export function BgStyleSwitcher() {
  const [styleId, setStyleId] = useState<BgStyleId>("slate");

  useEffect(() => {
    const saved = window.localStorage.getItem("campus-bg-style") as BgStyleId | null;
    if (saved && STYLES.some((s) => s.id === saved)) {
      setStyleId(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-bg-style", styleId);
    window.localStorage.setItem("campus-bg-style", styleId);
  }, [styleId]);

  return (
    <div className="fixed bottom-3 right-3 z-50 flex items-center gap-1 rounded-lg border border-slate-300/80 bg-white/90 p-1 text-xs shadow-sm backdrop-blur">
      <span className="px-1.5 text-slate-500">背景</span>
      {STYLES.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => setStyleId(item.id)}
          className={`rounded px-2 py-1 font-medium transition ${
            styleId === item.id
              ? "bg-slate-900 text-white"
              : "text-slate-700 hover:bg-slate-100"
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}