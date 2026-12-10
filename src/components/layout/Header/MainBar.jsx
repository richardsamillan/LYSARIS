import { Menu, Search, User, ShoppingBag, MapPin } from "lucide-react";
import Logo from "../../ui/Logo";
import Container from "../../ui/Container";

export default function MainBar({ onMenuClick, district, onLocationClick }) {
  return (
    <Container className="grid grid-cols-3 items-center py-3">
      {/* Izquierda */}
      <div className="flex items-center">
        {/* Hamburguesa (solo móvil) */}
        <button
          onClick={onMenuClick}
          aria-label="Abrir menú"
          className="p-2 -ml-2 md:hidden text-ink"
        >
          <Menu size={24} />
        </button>

        {/* Distrito de envío (solo escritorio) */}
        <button
          onClick={onLocationClick}
          className="hidden md:flex items-center gap-2 text-sm text-ink/80 bg-cream/60 border border-ink/10 rounded-lg px-3 py-2 hover:border-honeyDeep transition-colors"
        >
          <MapPin size={16} />
          <span>{district ? `Entrega en ${district}` : "¿A dónde envías?"}</span>
          <span className="text-xs font-semibold text-honeyDeep border border-honeyDeep rounded-full px-3 py-0.5">
            {district ? "Cambiar" : "Elegir"}
          </span>
        </button>
      </div>

      {/* Centro */}
      <div className="flex justify-center">
        <Logo />
      </div>

      {/* Derecha */}
      <div className="flex items-center justify-end gap-3 text-ink">
        <div className="hidden lg:flex items-center gap-2 border border-ink/15 rounded-full px-4 py-2 w-56">
          <Search size={16} className="text-ink/60" />
          <input
            type="search"
            placeholder="Buscar"
            aria-label="Buscar productos"
            className="w-full bg-transparent text-sm outline-none placeholder:text-ink/50"
          />
        </div>

        <button aria-label="Buscar" className="lg:hidden p-2">
          <Search size={20} />
        </button>

        <button aria-label="Mi cuenta" className="p-2">
          <User size={20} />
        </button>

        <button aria-label="Carrito" className="p-2">
          <ShoppingBag size={20} />
        </button>
      </div>
    </Container>
  );
}