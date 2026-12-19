import { describeCallRequest, isCallback, type AnyLead, type CallbackLead, type Lead } from "./lead-intake";
import { heardFromLabel } from "./discovery";
import { frequencies } from "./scheduling";
import { firstTouchRows } from "./first-touch";

// Optional HubSpot hand-off. Server-only: the token is read from the environment
// and never reaches the browser. The lead is already stored/delivered by the
// primary paths before this runs; a failure here only logs a warning.

const api = "https://api.hubapi.com";
// HubSpot-defined association type: note → contact.
const noteToContact = 202;

export function hubspotToken() {
  const token = process.env.HUBSPOT_ACCESS_TOKEN?.trim();
  return token ? token : null;
}

export function splitName(name: string) {
  const parts = name.replace(/\s+/g, " ").trim().split(" ");
  return { firstname: parts[0] ?? "", lastname: parts.slice(1).join(" ") };
}

/** "First touch" block (round 2 spec 6a): labels only, or "None" when the visit carried no campaign or referrer. */
function firstTouchBlock(campaign: Record<string, string>) {
  const rows = firstTouchRows(campaign);
  return `<p><strong>First touch</strong></p>` + (rows.length
    ? `<ul>${rows.map(([label, value]) => `<li><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}</li>`).join("")}</ul>`
    : `<p>None recorded</p>`);
}

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c);

export function hubspotNoteBody(lead: Lead, receivedAt = new Date()) {
  const frequency = frequencies.find(([key]) => key === lead.frequency)?.[1] ?? "Not stated";
  const rows: [string, string][] = [
    ["Requested call times", describeCallRequest(lead)],
    ["Company", lead.company || "Not stated"],
    ["Region", lead.region || "Not stated"],
    ["Team size", lead.teamSize || "Not stated"],
    ["Systems involved", lead.systems.join(", ") || "Not stated"],
    ["How often the task happens", frequency],
    ["Other software", lead.software || "Not stated"],
    ["Website", lead.website || "Not stated"],
    ["How they heard about us", heardFromLabel(lead.heardFrom) || "Not stated"],
    ["Consent", lead.consent],
    ["Received", receivedAt.toISOString()],
  ];
  return `<p><strong>Free call request (website)</strong></p>` +
    `<p>${escapeHtml(lead.problem).replace(/\n/g, "<br>")}</p>` +
    `<ul>${rows.map(([label, value]) => `<li><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}</li>`).join("")}</ul>` +
    firstTouchBlock(lead.campaign) +
    `<p>Stage: New enquiry. Move to “Discovery booked” only after a time is confirmed.</p>`;
}

/** Note for a call-back request: the phone number leads, because the next step is to ring it. */
export function hubspotCallbackNoteBody(lead: CallbackLead, receivedAt = new Date()) {
  const rows: [string, string][] = [
    ["Phone", lead.phone],
    ["Email", lead.email || "Not given"],
    ["Consent", lead.consent],
    ["Received", receivedAt.toISOString()],
  ];
  return `<p><strong>Call-back request (website)</strong></p>` +
    `<p>${escapeHtml(lead.problem)}</p>` +
    `<ul>${rows.map(([label, value]) => `<li><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}</li>`).join("")}</ul>` +
    firstTouchBlock(lead.campaign) +
    `<p>Stage: New enquiry. Ring the number above to follow up.</p>`;
}

async function hubspot(token: string, path: string, body: unknown) {
  const response = await fetch(`${api}${path}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(body), signal: AbortSignal.timeout(8000), cache: "no-store", redirect: "error",
  });
  if (!response.ok) throw new Error(`HubSpot ${path} responded ${response.status}`);
  return response.json() as Promise<Record<string, unknown>>;
}

async function upsertByEmail(token: string, email: string, properties: Record<string, string>) {
  const upsert = await hubspot(token, "/crm/v3/objects/contacts/batch/upsert", {
    inputs: [{ idProperty: "email", id: email, properties }],
  });
  const results = Array.isArray(upsert.results) ? upsert.results as { id?: unknown }[] : [];
  return typeof results[0]?.id === "string" ? results[0].id : null;
}

/**
 * Call-backs with an email upsert like any enquiry. Without one there is no unique key
 * to match on, so a new contact is created with the phone number.
 */
async function callbackContact(token: string, lead: CallbackLead) {
  const properties: Record<string, string> = { ...splitName(lead.name), phone: lead.phone };
  if (lead.email) return upsertByEmail(token, lead.email, { email: lead.email, ...properties });
  const created = await hubspot(token, "/crm/v3/objects/contacts", { properties });
  return typeof created.id === "string" ? created.id : null;
}

/** Upsert the contact (by email where there is one), then attach the full enquiry as a note. */
export async function syncLeadToHubspot(lead: AnyLead, token = hubspotToken()) {
  if (!token) return { synced: false as const };
  let contactId: string | null;
  if (isCallback(lead)) contactId = await callbackContact(token, lead);
  else {
    const properties: Record<string, string> = { email: lead.email, ...splitName(lead.name) };
    if (lead.company) properties.company = lead.company;
    if (lead.website) properties.website = lead.website;
    contactId = await upsertByEmail(token, lead.email, properties);
  }
  if (!contactId) throw new Error("HubSpot upsert returned no contact id");
  const receivedAt = new Date();
  const body = isCallback(lead) ? hubspotCallbackNoteBody(lead, receivedAt) : hubspotNoteBody(lead, receivedAt);
  await hubspot(token, "/crm/v3/objects/notes", {
    properties: { hs_timestamp: receivedAt.toISOString(), hs_note_body: body },
    associations: [{ to: { id: contactId }, types: [{ associationCategory: "HUBSPOT_DEFINED", associationTypeId: noteToContact }] }],
  });
  return { synced: true as const, contactId };
}

/** Never throws. Logs a stable, non-personal event name on failure. */
export async function handOffToHubspot(lead: AnyLead) {
  if (!hubspotToken()) return;
  try { await syncLeadToHubspot(lead); }
  catch (error) { console.warn("discovery_crm_unavailable", error instanceof Error ? error.message : "unknown"); }
}
