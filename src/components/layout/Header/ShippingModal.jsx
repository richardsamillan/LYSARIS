import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Search, X } from "lucide-react";
import { districts } from "../../../data/districts";

// Quita tildes y mayúsculas para que "rimac" encuentre "Rímac"
const normalize = (text) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function ShippingModal({ open, current, onClose, onConfirm }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(current);

  // Cada vez que se abre: búsqueda limpia y selección actual
  useEffect(() => {
    if (open) {
      setQuery("");
      setSelected(current);
    }
  }, [open, current]);

  // Cerrar con Escape y bloquear el scroll del fondo
  useEffect(() => {
    if (!open) return;

    const onKey = (e) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const filtered = useMemo(
    () => districts.filter((d) => normalize(d).includes(normalize(query))),
    [query],
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-ink/50 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="shipping-title"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-paper rounded-3xl p-6 shadow-petal"
          >
            {/* Encabezado */}
            <div className="flex items-center justify-between mb-5">
              <h2 id="shipping-title" className="text-lg font-semibold text-ink">
                ¿A dónde envías?
              </h2>
              <button onClick={onClose} aria-label="Cerrar" className="p-1 text-ink/70 hover:text-ink">
                <X size={22} />
              </button>
            </div>

            <p className="text-sm font-medium text-ink mb-2">Selecciona el distrito</p>

            {/* Buscador */}
            <div className="flex items-center gap-2 border border-ink/20 rounded-xl px-3 py-2.5 focus-within:border-honeyDeep">
              <Search size={18} className="text-ink/50" />
              <input
                autoFocus
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Busca tu distrito"
                aria-label="Buscar distrito"
                className="w-full bg-transparent outline-none text-sm placeholder:text-ink/50"
              />
            </div>

            {/* Lista */}
            <ul className="mt-3 max-h-60 overflow-y-auto">
              {filtered.map((name) => (
                <li key={name}>
                  <button
                    onClick={() => setSelected(name)}
                    aria-pressed={selected === name}
                    className={`w-full flex items-center gap-3 text-left px-3 py-2.5 rounded-lg text-sm transition-colors ${
                      selected === name
                        ? "bg-honey/25 font-semibold text-ink"
                        : "hover:bg-ink/5 text-ink/90"
                    }`}
                  >
                    <MapPin size={16} className="text-ink/50" />
                    {name}
                  </button>
                </li>
              ))}

              {filtered.length === 0 && (
                <li className="px-3 py-6 text-center text-sm text-ink/60">
                  No encontramos ese distrito.
                </li>
              )}
            </ul>

            <p className="mt-4 text-xs text-ink/60 bg-ink/5 rounded-lg px-3 py-2">
              Te mostraremos disponibilidad y costos según dónde envíes.
            </p>

            <button
              onClick={() => onConfirm(selected)}
              disabled={!selected}
              className="mt-4 w-full bg-honey hover:bg-honeyDeep disabled:opacity-40 disabled:cursor-not-allowed text-ink font-semibold py-3 rounded-full transition-colors"
            >
              Confirmar
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}