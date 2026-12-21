import { OrielMark } from "./mark";

export function SiteNav() {
  return (
    <header className="o-nav">
      <a className="o-nav__brand" href="#street" aria-label="Oriel Parfums, back to the top">
        <OrielMark className="o-nav__mark" size={26} />
        <span className="o-nav__word">Oriel</span>
      </a>
      <nav aria-label="Main" className="o-nav__links">
        <a className="o-nav__link" href="#shelf">The shelf</a>
        <a className="o-nav__link" href="#atelier">Atelier</a>
        <a className="o-nav__link" href="#ingredients">Ingredients</a>
        <a className="o-nav__reserve" href="#reserve">Reserve</a>
      </nav>
    </header>
  );
}
