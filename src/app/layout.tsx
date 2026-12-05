import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ISWIW — I Search What I Want",
  description: "Busca en la web con ISWIW, un buscador independiente.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
