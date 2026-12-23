import { PageSchema } from "../page-schema";
import { metadataFromRegistry } from "../content-registry";
import { Snapshot } from "../offer/Offer";

export const metadata = metadataFromRegistry("/snapshot");

export default function SnapshotPage() {
  return <main className="offer" id="main-content">
      <PageSchema path="/snapshot" name="Free digital presence snapshot" description="A free one-page review of discoverability, trust and contact options. A full audit is a separate paid service." kind="WebPage" /><Snapshot standalone /></main>;
}
