import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Menu, X } from "lucide-react";
import { menuCategories } from "../../../data/menu";

export default function MegaMenu() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(menuCategories[0].id);
  const ref = useRef(null);

  // Cerrar con Escape o al hacer clic fuera del menú
  useEffect(() => {
    if (!open) return;

    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };

    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [open]);

  const active = menuCategories.find((c) => c.id === activeId);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mega-menu"
        className="inline-flex items-center gap-2 text-sm font-semibold text-honeyDeep border border-honeyDeep rounded-full px-4 py-2 hover:bg-honey hover:text-ink hover:border-honey transition-colors"
      >
        {open ? <X size={18} /> : <Menu size={18} />}
        Menú
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mega-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute left-0 top-full mt-3 z-50 grid grid-cols-[16rem_1fr] w-[min(56rem,92vw)] bg-paper rounded-3xl shadow-petal border border-ink/10 overflow-hidden"
          >
            {/* Columna izquierda: categorías */}
            <ul className="py-4 border-r border-ink/10">
              {menuCategories.map(({ id, label }) => (
                <li key={id}>
                  <button
                    onMouseEnter={() => setActiveId(id)}
                    onFocus={() => setActiveId(id)}
                    onClick={() => setActiveId(id)}
                    className={`w-full flex items-center justify-between px-6 py-3 text-sm transition-colors ${
                      activeId === id
                        ? "bg-honey/20 font-semibold text-ink"
                        : "text-ink/85 hover:bg-ink/5"
                    }`}
                  >
                    {label}
                    <ChevronRight size={16} className="text-honeyDeep" />
                  </button>
                </li>
              ))}
            </ul>

            {/* Columna derecha: subcategorías de la categoría activa */}
            <ul className="grid grid-cols-2 content-start gap-x-6 gap-y-1 p-6">
              {active.items.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    onClick={() => setOpen(false)}
                    className="block py-2 text-sm text-ink/80 hover:text-honeyDeep transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}