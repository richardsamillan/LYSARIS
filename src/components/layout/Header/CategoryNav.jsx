import { categories, PROMO_LINK } from "../../../data/navigation";
import Container from "../../ui/Container";
import MegaMenu from "./MegaMenu";

export default function CategoryNav() {
  return (
    <nav
      aria-label="Categorías"
      className="hidden md:block border-t border-ink/10"
    >
      <Container className="flex items-center justify-between py-3">
        <div className="flex items-center gap-8">
          <MegaMenu />

          <ul className="flex items-center gap-8 text-sm font-medium">
            {categories.map(({ id, label, href }) => (
              <li key={id}>
                <a
                  href={href}
                  className="text-ink/85 hover:text-honeyDeep transition-colors"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <a
          href={PROMO_LINK.href}
          className="inline-flex items-center text-sm font-semibold text-honeyDeep border border-honeyDeep hover:bg-honey hover:text-ink hover:border-honey rounded-full px-5 py-2 transition-colors"
        >
          {PROMO_LINK.label}
        </a>
      </Container>
    </nav>
  );
}
