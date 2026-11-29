import { CountryLandingServer, countryMetadata } from "@/components/luxora/CountryLandingServer";

export const metadata = countryMetadata("uy");

export default function Page() {
  return <CountryLandingServer code="uy" />;
}
