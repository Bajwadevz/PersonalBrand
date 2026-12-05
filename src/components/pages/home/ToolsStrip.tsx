import Link from "next/link";

// HubSpot has no integration page of its own; the HubSpot and Xero guide is linked in the note.
const tools: readonly (readonly [string, string | null])[] = [
  ["ServiceM8", "/integrations/servicem8"], ["simPRO", "/integrations/simpro"], ["Xero", "/integrations/xero"],
  ["MYOB", "/integrations/myob"], ["HubSpot", null], ["Cliniko", "/integrations/cliniko"], ["n8n", "/integrations/n8n"],
];

/** Static row of the software we build inside. Plain text names (not logos), each linked to its page. */
export default function ToolsStrip() {
  return (
    <section className="home-tools" aria-labelledby="home-tools-heading">
      <div className="agency-wrap home-tools-inner">
        <h2 id="home-tools-heading" className="home-tools-heading">Works inside the software you already pay for</h2>
        <ul className="home-tools-list">
          {tools.map(([name, href]) => <li key={name}>{href ? <Link href={href}>{name}</Link> : <span>{name}</span>}</li>)}
        </ul>
        <p className="home-tools-note">Run HubSpot and Xero together? Read our <Link href="/blog/hubspot-xero-integration-guide">Xero HubSpot integration</Link> guide. Tool names belong to their owners. No partnership is implied.</p>
      </div>
    </section>
  );
}
