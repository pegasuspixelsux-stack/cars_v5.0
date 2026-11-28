"use client";

import { AnimatePresence, motion } from "motion/react";
import { AlertTriangle, Loader2 } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

const SPRING = { type: "spring", stiffness: 400, damping: 32 } as const;

/** Small destructive-action confirmation (alert dialog). Focus starts on Cancel. */
export function ConfirmDialog({
  open,
  title,
  body,
  confirmLabel,
  onCancel,
  onConfirm,
}: {
  open: boolean;
  title: string;
  body: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => Promise<void> | void;
}) {
  return <AnimatePresence>{open && <Panel title={title} body={body} confirmLabel={confirmLabel} onCancel={onCancel} onConfirm={onConfirm} />}</AnimatePresence>;
}

function Panel({ title, body, confirmLabel, onCancel, onConfirm }: Omit<Parameters<typeof ConfirmDialog>[0], "open">) {
  const titleId = useId();
  const bodyId = useId();
  const cancelRef = useRef<HTMLButtonElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    cancelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && !busy && onCancel();
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      prev?.focus?.();
    };
  }, [onCancel, busy]);

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center p-4">
      <motion.div aria-hidden className="absolute inset-0 bg-black/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} onClick={() => !busy && onCancel()} />
      <motion.div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={bodyId}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.12 } }}
        transition={SPRING}
        className="relative w-full max-w-[400px] rounded-[22px] bg-white p-6 shadow-2xl"
      >
        <span className="grid size-11 place-items-center rounded-full bg-[#D70015]/10 text-[#D70015]">
          <AlertTriangle size={20} aria-hidden />
        </span>
        <h2 id={titleId} className="mt-4 text-[18px] font-semibold tracking-[-0.015em]">
          {title}
        </h2>
        <p id={bodyId} className="mt-1.5 text-[14.5px] leading-relaxed text-muted">
          {body}
        </p>
        {error && <p role="alert" className="mt-3 text-[13.5px] text-[#D70015]">{error}</p>}
        <div className="mt-6 flex justify-end gap-2">
          <button ref={cancelRef} type="button" onClick={onCancel} disabled={busy} className="press h-11 rounded-full px-5 text-[14px] font-semibold hover:bg-surface">
            Cancelar
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              setError(null);
              try {
                await onConfirm();
              } catch (e) {
                setError(e instanceof Error ? e.message : "No se pudo completar la acción.");
                setBusy(false);
              }
            }}
            className="press flex h-11 items-center gap-2 rounded-full bg-[#D70015] px-5 text-[14px] font-semibold text-white disabled:opacity-70"
          >
            {busy && <Loader2 size={16} className="animate-spin" aria-hidden />}
            {confirmLabel}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
