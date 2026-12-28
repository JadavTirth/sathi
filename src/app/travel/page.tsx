import { buildPageMetadata } from "@/config/brand";
import { TaxiGroupExperience } from "@/components/features/TaxiGroupExperience";

export const metadata = buildPageMetadata(
  "Sathi Taxi — Group Matching & Personal Taxi",
  "Match with travellers heading to your destination, pool into one taxi matched by seats and luggage space, or reserve a Personal Taxi privately.",
  "/travel"
);

export default function TravelPage() {
  return <TaxiGroupExperience />;
}
