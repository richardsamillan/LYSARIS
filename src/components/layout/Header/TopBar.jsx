import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";
import { socials, WHATSAPP_URL } from "../../../data/navigation";
import Container from "../../ui/Container";

const icons = {
  facebook: FaFacebookF,
  instagram: FaInstagram,
  tiktok: FaTiktok,
};

export default function TopBar() {
  return (
    <div className="hidden md:block">
      <Container className="flex items-center justify-between py-2">
        <ul className="flex items-center gap-4">
          {socials.map(({ id, label, href }) => {
            const Icon = icons[id];
            return (
              <li key={id}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-ink/70 hover:text-honeyDeep transition-colors"
                >
                  <Icon size={18} />
                </a>
              </li>
            );
          })}
        </ul>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escríbenos por WhatsApp"
          className="inline-flex items-center gap-2 text-xs text-ink/80 border border-ink/15 rounded-full px-3 py-1 hover:border-honeyDeep hover:text-honeyDeep transition-colors"
        >
          <FaWhatsapp size={16} />
          WhatsApp
        </a>
      </Container>
    </div>
  );
}