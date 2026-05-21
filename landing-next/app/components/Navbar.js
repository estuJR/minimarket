import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>MiniMarket Web</h2>

      <div className="navLinks">
        <Link href="/">Inicio</Link>
        <Link href="/about">Acerca de</Link>
        <Link href="/categories">Categorías</Link>
      </div>
    </nav>
  );
}