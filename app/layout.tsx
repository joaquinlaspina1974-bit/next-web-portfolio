import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://webs-locales-ia.vercel.app"),
  title: "Portfolio de demos para negocios locales",
  description: "Ejemplos conceptuales de landings para cafeteria, barberia, estetica y tienda de deco.",
  openGraph: {
    title: "Portfolio de demos para negocios locales",
    description: "Ejemplos conceptuales de landings para cafeteria, barberia, estetica y tienda de deco.",
    url: "/",
    siteName: "Webs Locales IA",
    locale: "es_AR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
