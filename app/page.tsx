import Offer from "./offer/Offer";
import { metadataFromRegistry } from "./content-registry";

export const metadata = metadataFromRegistry("/");

export default function HomePage() {
  return <Offer />;
}
