export default function About() {
  return (
    <main className="page">
      <section className="contentSection">
        <p className="eyebrow">Acerca del proyecto</p>

        <h1>¿Qué es MiniMarket Web?</h1>

        <p>
          MiniMarket Web es una simulación de una tienda online creada como
          laboratorio académico. El objetivo del proyecto es demostrar el uso de
          React, Vite, Next.js, CSS, Git, GitHub y GitHub Pages dentro de una
          aplicación web completa.
        </p>

        <p>
          La tienda representa un mercado digital donde se venden productos de
          varias categorías, como tecnología, hogar, ropa, accesorios, papelería
          y deportes.
        </p>

        <div className="infoBox">
          <h2>Diferencia entre Vite + React y Next.js</h2>

          <p>
            La aplicación principal fue creada con Vite + React. Esta parte es
            interactiva y contiene el catálogo de productos, filtros, carrito,
            persistencia con localStorage y checkout simulado.
          </p>

          <p>
            La mini app secundaria fue creada con Next.js. Esta funciona como
            landing page informativa para explicar el negocio ficticio, sus
            categorías y las funcionalidades principales de la tienda.
          </p>
        </div>
      </section>
    </main>
  );
}