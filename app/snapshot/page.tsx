import { metadataFromRegistry } from "../content-registry";
import { Snapshot } from "../offer/Offer";

export const metadata = metadataFromRegistry("/snapshot");

export default function SnapshotPage() {
  return <main className="offer" id="main-content"><Snapshot standalone /></main>;
}
