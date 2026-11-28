import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LUXORA — Drive Luxury",
  description: "Descubrí autos de lujo a la venta en Uruguay y Argentina y agendá una visita al showroom.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-UY" className="antialiased">
      <body>{children}</body>
    </html>
  );
}
