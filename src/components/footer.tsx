import { OrielMark } from "./mark";

export function SiteFooter() {
  return (
    <footer className="o-footer">
      <div className="o-footer__brand">
        <OrielMark size={34} />
        <span>Oriel Parfums</span>
      </div>
      <p>9 Passage des Verriers, 75003 Paris</p>
      <p>Tuesday to Saturday, 11:00 to 20:00</p>
      <p className="o-footer__copy">&#169; 2026 Oriel Parfums</p>
    </footer>
  );
}
