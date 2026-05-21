const categories = [
  {
    name: "Tecnología",
    description:
      "Productos como audífonos, teclados, mouse y accesorios digitales.",
  },
  {
    name: "Hogar",
    description:
      "Artículos útiles para el hogar, organización y espacios personales.",
  },
  {
    name: "Ropa",
    description: "Prendas básicas y cómodas para el uso diario.",
  },
  {
    name: "Accesorios",
    description:
      "Complementos como mochilas, relojes, gorras y artículos personales.",
  },
  {
    name: "Papelería",
    description:
      "Productos útiles para estudiantes, oficina y organización académica.",
  },
  {
    name: "Deportes",
    description:
      "Artículos para actividades físicas, entrenamientos y recreación.",
  },
];

export default function Categories() {
  return (
    <main className="page">
      <section className="contentSection">
        <p className="eyebrow">Productos disponibles</p>

        <h1>Categorías de MiniMarket Web</h1>

        <p>
          La tienda ofrece productos variados para simular la experiencia de un
          mercado web moderno. Cada categoría ayuda al usuario a encontrar más
          rápido lo que necesita.
        </p>

        <div className="cards">
          {categories.map((category) => (
            <article className="card" key={category.name}>
              <h3>{category.name}</h3>
              <p>{category.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}