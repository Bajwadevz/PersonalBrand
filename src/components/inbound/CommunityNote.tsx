import Link from "next/link";

/** Closing line on the three noindex legacy tools (round 2 spec 7e): points to the community. */
export default function CommunityNote() {
  return (
    <div className="agency">
      <p className="agency-wrap community-note">Want help using AI on your own business, not a generic example? <Link href="/community" data-cta="community-page" data-cta-placement="legacy-tool">The bajwaa.dev Community</Link> starts with your enquiries, with answers from the person who builds these systems. A$29 a month.</p>
    </div>
  );
}
