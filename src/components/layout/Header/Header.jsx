import { useState } from "react";
import TopBar from "./TopBar";
import MainBar from "./MainBar";
import ShippingModal from "./ShippingModal";

const STORAGE_KEY = "lysaris:district";

export default function Header() {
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
        onMenuClick={() => {}}
        district={district}
        onLocationClick={() => setShippingOpen(true)}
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