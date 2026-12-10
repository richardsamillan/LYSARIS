import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, MapPin, X } from "lucide-react";
import { categories, WHATSAPP_URL } from "../../../data/navigation";
import { menuCategories } from "../../../data/menu";
import Logo from "../../ui/Logo";

export default function MobileMenu({ open, onClose, district, onLocationClick }) {
  // Qué categoría del acordeón está desplegada (solo una a la vez)
  const [openId, setOpenId] = useState(null);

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

  // Al cerrar el panel, se pliega el acordeón
  useEffect(() => {
    if (!open) setOpenId(null);
  }, [open]);

  const toggle = (id) => setOpenId((current) => (current === id ? null : id));

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-ink/50 md:hidden"
          />

          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            aria-label="Menú de navegación"
            className="fixed top-0 left-0 z-50 h-full w-80 max-w-[88vw] overflow-y-auto bg-paper p-6 shadow-petal md:hidden"
          >
            <div className="flex items-center justify-between mb-6">
              <Logo />
              <button onClick={onClose} aria-label="Cerrar menú" className="p-2 text-ink">
                <X size={22} />
              </button>
            </div>

            <button
              onClick={onLocationClick}
              className="w-full flex items-center gap-2 text-sm text-ink/80 bg-cream/60 border border-ink/10 rounded-lg px-3 py-2.5 mb-6"
            >
              <MapPin size={16} />
              <span className="flex-1 text-left">
                {district ? `Entrega en ${district}` : "¿A dónde envías?"}
              </span>
              <span className="text-xs font-semibold text-honeyDeep">
                {district ? "Cambiar" : "Elegir"}
              </span>
            </button>

            {/* Acordeón: mismas categorías del menú de escritorio */}
            <p className="text-xs font-semibold uppercase tracking-wide text-ink/50 mb-2">
              Catálogo
            </p>
            <ul className="mb-6 border-t border-ink/10">
              {menuCategories.map(({ id, label, items }) => {
                const isOpen = openId === id;
                return (
                  <li key={id} className="border-b border-ink/10">
                    <button
                      onClick={() => toggle(id)}
                      aria-expanded={isOpen}
                      aria-controls={`submenu-${id}`}
                      className="w-full flex items-center justify-between py-3 text-base font-medium text-ink"
                    >
                      {label}
                      <ChevronDown
                        size={18}
                        className={`text-honeyDeep transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.ul
                          id={`submenu-${id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          {items.map(({ label: itemLabel, href }) => (
                            <li key={itemLabel}>
                              <a
                                href={href}
                                onClick={onClose}
                                className="block py-2 pl-4 text-sm text-ink/80 hover:text-honeyDeep transition-colors"
                              >
                                {itemLabel}
                              </a>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>

            {/* Enlaces directos de la página */}
            <ul className="flex flex-col gap-4 text-base font-medium text-ink">
              {categories.map(({ id, label, href }) => (
                <li key={id}>
                  <a
                    href={href}
                    onClick={onClose}
                    className="block py-1 hover:text-honeyDeep transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 block text-center bg-honey hover:bg-honeyDeep text-ink font-semibold py-3 rounded-full transition-colors"
            >
              Escríbenos
            </a>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}