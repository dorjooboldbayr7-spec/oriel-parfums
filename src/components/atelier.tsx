export function AtelierSection() {
  return (
    <section aria-labelledby="atelier-title" className="o-atelier" id="atelier">
      <figure className="o-atelier__figure">
        <img
          alt="Glass vials and pipettes on a black lacquer bench in the Oriel workroom"
          height={1120}
          loading="lazy"
          src="./assets/atelier.webp"
          width={896}
        />
      </figure>
      <div className="o-atelier__copy">
        <span aria-hidden="true" className="o-atelier__numeral">06</span>
        <h2 className="o-atelier__title" id="atelier-title">
          Made in a room <em>of glass.</em>
        </h2>
        <p>
          Every Oriel scent is blended in a small workroom behind the boutique. We make one batch at a
          time and let it rest for six weeks before it is poured.
        </p>
        <p>
          Each bottle carries its batch number. When a batch is gone, the next one takes its place on the
          shelf.
        </p>
      </div>
    </section>
  );
}
