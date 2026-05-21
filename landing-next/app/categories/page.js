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
    <main style={styles.page}>
      <nav style={styles.navbar}>
        <h2 style={styles.logo}>MiniMarket Web</h2>

        <div style={styles.navLinks}>
          <a style={styles.navLink} href="/">
            Inicio
          </a>
          <a style={styles.navLink} href="/about">
            Acerca de
          </a>
          <a style={styles.navLink} href="/categories">
            Categorías
          </a>
        </div>
      </nav>

      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <p style={styles.eyebrow}>Productos disponibles</p>

          <h1 style={styles.title}>Categorías de MiniMarket Web</h1>

          <p style={styles.heroText}>
            La tienda ofrece productos variados para simular la experiencia de
            un mercado web moderno. Cada categoría ayuda al usuario a encontrar
            más rápido lo que necesita.
          </p>
        </div>
      </section>

      <section style={styles.contentSection}>
        <div style={styles.cards}>
          {categories.map((category) => (
            <article style={styles.card} key={category.name}>
              <h3 style={styles.cardTitle}>{category.name}</h3>
              <p style={styles.cardText}>{category.description}</p>
            </article>
          ))}
        </div>

        <a style={styles.button} href="/">
          Volver al inicio
        </a>
      </section>

      <footer style={styles.footer}>
        <p>
          MiniMarket Web - Landing page creada con Next.js para complementar la
          tienda principal hecha con Vite + React.
        </p>
      </footer>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    margin: 0,
    background: "#f6f1eb",
    color: "#2d2520",
    fontFamily: "Arial, Helvetica, sans-serif",
  },
  navbar: {
    background: "#3d3028",
    color: "white",
    padding: "18px 8%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logo: {
    margin: 0,
    fontSize: "26px",
    fontWeight: "800",
  },
  navLinks: {
    display: "flex",
    gap: "24px",
  },
  navLink: {
    color: "white",
    textDecoration: "none",
    fontWeight: "bold",
  },
  hero: {
    background: "linear-gradient(135deg, #6f4e37, #b08968)",
    color: "white",
    padding: "85px 8%",
    textAlign: "center",
  },
  heroContent: {
    maxWidth: "900px",
    margin: "0 auto",
  },
  eyebrow: {
    color: "#f6e8d8",
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: "1px",
    fontSize: "13px",
    marginBottom: "8px",
  },
  title: {
    fontSize: "50px",
    margin: "10px 0 15px",
  },
  heroText: {
    fontSize: "18px",
    lineHeight: "1.7",
  },
  contentSection: {
    padding: "55px 8%",
  },
  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
    maxWidth: "1100px",
    margin: "0 auto",
  },
  card: {
    background: "white",
    padding: "26px",
    borderRadius: "18px",
    boxShadow: "0 8px 20px rgba(73, 55, 40, 0.12)",
  },
  cardTitle: {
    color: "#6f4e37",
    marginTop: 0,
    fontSize: "24px",
  },
  cardText: {
    fontSize: "16px",
    lineHeight: "1.6",
  },
  button: {
    display: "block",
    width: "fit-content",
    margin: "32px auto 0",
    background: "#6f4e37",
    color: "white",
    padding: "14px 24px",
    borderRadius: "12px",
    textDecoration: "none",
    fontWeight: "bold",
  },
  footer: {
    background: "#3d3028",
    color: "white",
    textAlign: "center",
    padding: "24px 8%",
  },
};