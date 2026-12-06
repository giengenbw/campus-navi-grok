import { X } from "lucide-react";
import { useEffect, useId, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from "react";
import { clsx } from "clsx";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "line" | "ghost" | "danger";
  size?: "md" | "icon";
};

export function Button({ variant = "line", size = "md", className, type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={clsx(
        "btn inline-flex shrink-0 items-center justify-center gap-2 rounded-sm font-medium transition-opacity",
        size === "icon" ? "h-11 w-11" : "h-11 px-3 text-sm",
        variant === "primary" && "bg-accent text-accent-ink",
        variant === "line" && "border border-line bg-surface text-ink",
        variant === "ghost" && "bg-transparent text-ink",
        variant === "danger" && "bg-transparent text-accent",
        "disabled:opacity-40",
        className,
      )}
      {...props}
    />
  );
}

export function Field({ label, ...props }: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <label className="block text-sm" htmlFor={id}>
      <span className="mb-1 block text-xs font-medium text-muted">{label}</span>
      <input
        id={id}
        className="h-11 w-full rounded-sm border border-line bg-surface px-3 text-sm text-ink outline-none"
        {...props}
      />
    </label>
  );
}

export function Modal({
  open,
  title,
  children,
  onClose,
}: {
  open: boolean;
  title: string;
  children: ReactNode;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 sm:items-center"
      onMouseDown={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="shadow-panel max-h-[85dvh] w-full overflow-auto rounded-t-xl bg-surface p-4 sm:max-w-md sm:rounded-xl sm:p-5"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">{title}</h2>
          <Button variant="ghost" size="icon" onClick={onClose} aria-label="Schließen">
            <X size={18} />
          </Button>
        </div>
        {children}
      </div>
    </div>
  );
}
