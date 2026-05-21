export default function About() {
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
          <p style={styles.eyebrow}>Acerca del proyecto</p>

          <h1 style={styles.title}>¿Qué es MiniMarket Web?</h1>

          <p style={styles.heroText}>
            MiniMarket Web es una simulación de una tienda online creada como
            laboratorio académico. El objetivo del proyecto es demostrar el uso
            de React, Vite, Next.js, CSS, Git, GitHub y GitHub Pages dentro de
            una aplicación web completa.
          </p>
        </div>
      </section>

      <section style={styles.contentSection}>
        <div style={styles.infoBox}>
          <h2 style={styles.sectionTitle}>Idea del negocio ficticio</h2>

          <p style={styles.text}>
            La tienda representa un mercado digital donde se venden productos de
            varias categorías, como tecnología, hogar, ropa, accesorios,
            papelería y deportes.
          </p>
        </div>

        <div style={styles.infoBox}>
          <h2 style={styles.sectionTitle}>Diferencia entre Vite + React y Next.js</h2>

          <p style={styles.text}>
            La aplicación principal fue creada con Vite + React. Esta parte es
            interactiva y contiene el catálogo de productos, filtros, carrito,
            persistencia con localStorage y checkout simulado.
          </p>

          <p style={styles.text}>
            La mini app secundaria fue creada con Next.js. Esta funciona como
            landing page informativa para explicar el negocio ficticio, sus
            categorías y las funcionalidades principales de la tienda.
          </p>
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
    maxWidth: "1100px",
    margin: "0 auto",
  },
  infoBox: {
    background: "white",
    padding: "28px",
    borderRadius: "18px",
    boxShadow: "0 8px 20px rgba(73, 55, 40, 0.12)",
    marginBottom: "24px",
  },
  sectionTitle: {
    color: "#6f4e37",
    fontSize: "28px",
    marginTop: 0,
  },
  text: {
    fontSize: "17px",
    lineHeight: "1.7",
  },
  button: {
    display: "inline-block",
    marginTop: "12px",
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