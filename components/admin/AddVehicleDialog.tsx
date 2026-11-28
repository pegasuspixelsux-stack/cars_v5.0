"use client";

import { AnimatePresence, motion } from "motion/react";
import { ImagePlus, Loader2, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { getIdToken } from "@/lib/auth";
import { isImageKitConfigured, uploadToImageKit } from "@/lib/imagekit";
import { CATEGORIES, type Category, type Location } from "@/components/luxora/data";
import { useLocations } from "@/lib/locations";
import { useDealer } from "./DealerProvider";
import { VEHICLE_STATUS_LABEL, type VehicleStatus } from "./data";

export function AddVehicleDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  return <AnimatePresence>{open && <Dialog onClose={onClose} />}</AnimatePresence>;
}

const SPRING = { type: "spring", stiffness: 400, damping: 32 } as const;

function Dialog({ onClose }: { onClose: () => void }) {
  const { addVehicle, source } = useDealer();
  const { locations } = useLocations();
  const titleId = useId();
  const panelRef = useRef<HTMLFormElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [status, setStatus] = useState<VehicleStatus>("available");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const live = source === "firestore";

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    panelRef.current?.querySelector<HTMLElement>("input:not([type=file])")?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && !busy && onClose();
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      prev?.focus?.();
    };
  }, [onClose, busy]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const text = (k: string) => String(d.get(k) ?? "").trim();
    const make = text("make");
    const model = text("model");
    const year = Number(d.get("year"));
    const price = Number(d.get("price"));
    const mileage = Number(d.get("mileage"));
    if (!make || !model || !year || !price) return setError("Completá marca, modelo, año y precio de venta.");
    if (files.length === 0) return setError("Agregá al menos una foto.");
    setBusy(true);
    setError(null);
    try {
      let images = previews;
      let imageFileIds: string[] = [];
      if (live) {
        if (!isImageKitConfigured) throw new Error("ImageKit no está configurado: agregá las claves de .env.example.");
        const token = await getIdToken();
        if (!token) throw new Error("Iniciá sesión con tu cuenta de Firebase para subir fotos.");
        const uploaded = await Promise.all(files.map((f) => uploadToImageKit(f, token)));
        images = uploaded.map((u) => u.url);
        imageFileIds = uploaded.map((u) => u.fileId);
      }
      const n = Date.now() % 1000;
      await addVehicle({
        make,
        model,
        trim: text("trim"),
        year,
        price,
        mileage,
        category: text("category") as Category,
        location: text("location") as Location,
        engine: text("engine"),
        horsepower: 0,
        transmission: text("transmission"),
        drivetrain: text("drivetrain"),
        fuel: text("fuel"),
        exteriorColor: text("exteriorColor"),
        interiorColor: text("interiorColor"),
        vin: text("vin").toUpperCase(),
        stockNumber: `LX-${year}-${String(n).padStart(3, "0")}`,
        status,
        verified: true,
        images,
        imageFileIds,
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo guardar el auto.");
      setBusy(false);
    }
  }

  const field = "h-12 w-full rounded-[12px] bg-surface px-3.5 text-[15px] font-normal text-ink outline-none focus:shadow-[0_0_0_2px_rgba(0,122,255,0.45)]";
  const label = "flex flex-col gap-1.5 text-[13px] font-semibold";

  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4">
      <motion.div aria-hidden className="absolute inset-0 bg-black/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} onClick={() => !busy && onClose()} />
      <motion.form
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onSubmit={onSubmit}
        noValidate
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.15 } }}
        transition={SPRING}
        className="relative flex max-h-[92dvh] w-full max-w-[600px] flex-col overflow-hidden rounded-[24px] bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-black/[0.06] py-2 pr-2 pl-5">
          <h2 id={titleId} className="text-[17px] font-semibold tracking-[-0.015em]">Agregar auto a la venta</h2>
          <button type="button" onClick={onClose} disabled={busy} aria-label="Cerrar" className="press grid size-11 place-items-center rounded-full text-muted hover:bg-surface">
            <X size={18} aria-hidden />
          </button>
        </div>

        <div className="flex flex-col gap-4 overflow-y-auto p-5">
          {/* Photos */}
          <div>
            <p className="mb-1.5 text-[13px] font-semibold">Fotos</p>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {previews.map((src, i) => (
                <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-[12px] bg-surface">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt={`Foto ${i + 1}`} className="size-full object-cover" />
                  {i === 0 && <span className="absolute bottom-1 left-1 rounded-full bg-black/70 px-1.5 py-0.5 text-[10.5px] font-semibold text-white">Portada</span>}
                </div>
              ))}
              <label className="flex aspect-[4/3] cursor-pointer flex-col items-center justify-center gap-1 rounded-[12px] border border-dashed border-black/15 bg-surface text-muted hover:border-black/30">
                <ImagePlus size={20} aria-hidden />
                <span className="text-[12px] font-medium">Agregar fotos</span>
                <input
                  type="file"
                  multiple
                  accept="image/jpeg,image/png,image/webp"
                  className="sr-only"
                  onChange={(e) => {
                    const picked = [...(e.target.files ?? [])];
                    setFiles((f) => [...f, ...picked]);
                    setPreviews((p) => [...p, ...picked.map((f) => URL.createObjectURL(f))]);
                  }}
                />
              </label>
            </div>
            <p className="mt-1.5 text-[12px] text-muted">{live ? "Se suben a ImageKit.io al guardar." : "Modo demo: las fotos quedan en esta sesión del navegador."}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <label className={label}>Marca<input name="make" className={field} placeholder="Porsche" /></label>
            <label className={label}>Modelo<input name="model" className={field} placeholder="911" /></label>
            <label className={label}>Versión<input name="trim" className={field} placeholder="Carrera S" /></label>
            <label className={label}>Año<input name="year" type="number" inputMode="numeric" defaultValue={2025} className={`${field} tabular-nums`} /></label>
            <label className={label}>Precio de venta (US$)<input name="price" type="number" inputMode="numeric" placeholder="148900" className={`${field} tabular-nums`} /></label>
            <label className={label}>Kilometraje (km)<input name="mileage" type="number" inputMode="numeric" placeholder="4200" className={`${field} tabular-nums`} /></label>
            <label className={label}>Categoría<select name="category" className={field}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></label>
            <label className={label}>Transmisión<select name="transmission" className={field}><option>Automática</option><option>Doble embrague</option><option>Manual</option></select></label>
            <label className={label}>Combustible<select name="fuel" className={field}><option>Nafta</option><option>Diésel</option><option>Híbrido</option><option>Eléctrico</option></select></label>
            <label className={label}>Motor<input name="engine" className={field} placeholder="3.0L flat-6 turbo" /></label>
            <label className={label}>Tracción<select name="drivetrain" className={field}><option>RWD</option><option>AWD</option><option>FWD</option><option>4WD</option></select></label>
            <label className={label}>Ubicación<select name="location" className={field}>{locations.map((l) => <option key={l.id}>{l.name}</option>)}</select></label>
            <label className={label}>Color exterior<input name="exteriorColor" className={field} placeholder="Plata GT" /></label>
            <label className={label}>Interior<input name="interiorColor" className={field} placeholder="Cuero negro" /></label>
            <label className={label}>VIN<input name="vin" className={`${field} uppercase tabular-nums`} maxLength={17} placeholder="17 caracteres" /></label>
          </div>

          <div role="radiogroup" aria-label="Estado" className="grid grid-cols-3 rounded-[12px] bg-surface p-1">
            {(["available", "reserved", "sold"] as const).map((s) => (
              <button key={s} type="button" role="radio" aria-checked={status === s} onClick={() => setStatus(s)} className="relative h-11 rounded-[9px] text-[14px] font-semibold">
                {status === s && <motion.span layoutId="status-seg" aria-hidden className="absolute inset-0 rounded-[9px] bg-white shadow-sm" transition={SPRING} />}
                <span className="relative">{VEHICLE_STATUS_LABEL[s]}</span>
              </button>
            ))}
          </div>

          {error && <p role="alert" className="text-[13.5px] text-[#D70015]">{error}</p>}
        </div>

        <div className="flex justify-end gap-2 border-t border-black/[0.06] p-4">
          <button type="button" onClick={onClose} disabled={busy} className="press h-11 rounded-full px-5 text-[14px] font-semibold hover:bg-surface">Cancelar</button>
          <button type="submit" disabled={busy} className="press flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-[14px] font-semibold text-white disabled:opacity-70">
            {busy && <Loader2 size={16} className="animate-spin" aria-hidden />}
            {busy ? "Guardando…" : "Guardar auto"}
          </button>
        </div>
      </motion.form>
    </div>
  );
}
