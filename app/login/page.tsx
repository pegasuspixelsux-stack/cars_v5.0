import type { Metadata } from "next";
import { LoginView } from "@/components/luxora/LoginView";

export const metadata: Metadata = {
  title: { absolute: "Ingresar al panel | LUXORA" },
  description: "Ingresá al panel de LUXORA para gestionar el inventario, las consultas y las visitas al showroom.",
  // Private area: keep out of search results.
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return <LoginView />;
}
