import { CountryLandingServer, countryMetadata } from "@/components/luxora/CountryLandingServer";

export const metadata = countryMetadata("ar");

export default function Page() {
  return <CountryLandingServer code="ar" />;
}
