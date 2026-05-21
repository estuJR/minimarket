import "./globals.css";

export const metadata = {
  title: "MiniMarket Web",
  description: "Landing page informativa de MiniMarket Web",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}