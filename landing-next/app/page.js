export default function Home() {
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
          <p style={styles.eyebrow}>Landing page creada con Next.js</p>

          <h1 style={styles.title}>MiniMarket Web</h1>

          <p style={styles.heroText}>
            MiniMarket Web es un negocio ficticio que simula una tienda online
            moderna, donde los usuarios pueden explorar productos, agregar
            artículos al carrito y realizar una compra simulada.
          </p>

          <a
            style={styles.mainButton}
            href="https://javieralvizures2006.github.io/minimarket/"
            target="_blank"
          >
            Ir a la tienda principal
          </a>
        </div>
      </section>

      <section style={styles.contentSection}>
        <h2 style={styles.sectionTitle}>¿Qué funcionalidades tiene la tienda?</h2>

        <div style={styles.cards}>
          <article style={styles.card}>
            <h3 style={styles.cardTitle}>Catálogo interactivo</h3>
            <p style={styles.cardText}>
              La tienda principal muestra productos con imagen, nombre,
              categoría, precio, descripción, stock y etiqueta.
            </p>
          </article>

          <article style={styles.card}>
            <h3 style={styles.cardTitle}>Filtros y búsqueda</h3>
            <p style={styles.cardText}>
              El usuario puede buscar productos por nombre, filtrar por
              categoría, filtrar por etiqueta y ordenar por precio.
            </p>
          </article>

          <article style={styles.card}>
            <h3 style={styles.cardTitle}>Carrito de compras</h3>
            <p style={styles.cardText}>
              Permite agregar productos, aumentar o disminuir cantidades,
              eliminar artículos, vaciar el carrito y calcular el total.
            </p>
          </article>

          <article style={styles.card}>
            <h3 style={styles.cardTitle}>Checkout simulado</h3>
            <p style={styles.cardText}>
              Incluye un formulario de compra con validación de campos vacíos,
              correo electrónico y carrito vacío.
            </p>
          </article>
        </div>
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
    padding: "90px 8%",
    textAlign: "center",
  },
  heroContent: {
    maxWidth: "850px",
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
    fontSize: "54px",
    margin: "10px 0 15px",
  },
  heroText: {
    fontSize: "18px",
    lineHeight: "1.7",
  },
  mainButton: {
    display: "inline-block",
    marginTop: "25px",
    background: "white",
    color: "#6f4e37",
    padding: "14px 24px",
    borderRadius: "12px",
    textDecoration: "none",
    fontWeight: "bold",
  },
  contentSection: {
    padding: "55px 8%",
  },
  sectionTitle: {
    fontSize: "34px",
    marginBottom: "20px",
  },
  cards: {
    marginTop: "28px",
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "18px",
  },
  card: {
    background: "white",
    padding: "24px",
    borderRadius: "18px",
    boxShadow: "0 8px 20px rgba(73, 55, 40, 0.12)",
  },
  cardTitle: {
    color: "#6f4e37",
    marginTop: 0,
    fontSize: "22px",
  },
  cardText: {
    fontSize: "15px",
    lineHeight: "1.6",
  },
  footer: {
    background: "#3d3028",
    color: "white",
    textAlign: "center",
    padding: "24px 8%",
  },
};