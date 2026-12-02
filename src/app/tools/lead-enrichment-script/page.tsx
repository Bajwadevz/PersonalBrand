import { pageMetadata } from "@/lib/page-metadata";
import LeadEnrichmentClient from "./LeadEnrichmentClient";

export const metadata = {
  ...pageMetadata(
    "/tools/lead-enrichment-script",
    "Lead Enrichment Script Generator",
    "Generate JavaScript or Python examples for formatting lead data before sending it to a CRM through n8n or Make.",
  ),
  // Kept live for existing visitors but out of search: off-topic for the agency (SEO round 3).
  robots: { index: false, follow: true },
};

export default function LeadEnrichmentPage() {
  return <LeadEnrichmentClient />;
}
