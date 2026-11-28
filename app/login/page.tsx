import type { Metadata } from "next";
import { LoginView } from "@/components/luxora/LoginView";

export const metadata: Metadata = {
  title: "Ingresar — LUXORA",
  description: "Ingresá al panel de LUXORA para gestionar el inventario, las consultas y las visitas al showroom.",
};

export default function LoginPage() {
  return <LoginView />;
}
