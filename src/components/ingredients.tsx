const ingredients = [
  { image: "./assets/ingredients/rose.webp", name: "Damask rose", used: "Nuit Rose" },
  { image: "./assets/ingredients/orris.webp", name: "Orris root", used: "Iris Glass" },
  { image: "./assets/ingredients/vetiver.webp", name: "Vetiver", used: "Smoked Vetiver" },
  { image: "./assets/ingredients/fig.webp", name: "Fig leaf", used: "White Fig" },
];

export function IngredientsSection() {
  return (
    <section aria-labelledby="ingredients-title" className="o-ingredients" id="ingredients">
      <h2 className="o-ingredients__title" id="ingredients-title">
        What is inside the bottles.
      </h2>
      <ul className="o-ingredients__row">
        {ingredients.map((item) => (
          <li className="o-ingredient" key={item.name}>
            <div className="o-ingredient__frame">
              <img alt={item.name} height={1168} loading="lazy" src={item.image} width={880} />
            </div>
            <p className="o-ingredient__name">{item.name}</p>
            <p className="o-ingredient__used">In {item.used}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
