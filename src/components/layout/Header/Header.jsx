import { useState } from "react";
import TopBar from "./TopBar";
import MainBar from "./MainBar";
import CategoryNav from "./CategoryNav";
import MobileMenu from "./MobileMenu";
import ShippingModal from "./ShippingModal";

const STORAGE_KEY = "lysaris:district";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [shippingOpen, setShippingOpen] = useState(false);

  // Recuerda el distrito aunque recargues la página
  const [district, setDistrict] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  });

  const handleConfirm = (value) => {
    setDistrict(value);
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // si el navegador bloquea el almacenamiento, seguimos sin guardar
    }
    setShippingOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-paper border-b border-ink/10">
      <TopBar />
      <MainBar
        onMenuClick={() => setMenuOpen(true)}
        district={district}
        onLocationClick={() => setShippingOpen(true)}
      />
      <CategoryNav />

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        district={district}
        onLocationClick={() => {
          setMenuOpen(false);
          setShippingOpen(true);
        }}
      />
      <ShippingModal
        open={shippingOpen}
        current={district}
        onClose={() => setShippingOpen(false)}
        onConfirm={handleConfirm}
      />
    </header>
  );
}