"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { agencyEmail } from "@/lib/discovery";
import { funnelEvent } from "@/lib/funnel-events";

type Status = "idle" | "loading" | "success" | "error";

/**
 * Optional email opt-in for new guides and calculators. Posts to /api/subscribe (Kit).
 * `placement` is a short non-personal label, for example "roi-calculator". It is sent
 * with the analytics events and to the route, which tags the subscriber in Kit only when
 * KIT_TAG_IDS maps that label to a tag.
 */
/** `headingLevel` keeps the page outline in order: "h2" where the box sits before the first h2 (the ROI calculator). */
export default function InlineOptIn({ placement = "tools", headingLevel = "h3" }: { placement?: string; headingLevel?: "h2" | "h3" }) {
    const Heading = headingLevel;
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState<Status>("idle");
    const [errorMessage, setErrorMessage] = useState("");
    const started = useRef(false);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (status === "loading") return;
        setStatus("loading");
        setErrorMessage("");

        let reason = "network";
        try {
            const res = await fetch("/api/subscribe", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, placement }),
            });
            if (res.ok) {
                setStatus("success");
                setEmail("");
                funnelEvent("optin_submit_success", { placement });
                return;
            }
            reason = res.status === 400 ? "invalid" : "unavailable";
        } catch { /* Network failure: reason stays "network". */ }

        setStatus("error");
        setErrorMessage(reason === "invalid"
            ? "Please check the email address and try again."
            : `We couldn’t add you just now. Please try again later, or email ${agencyEmail}.`);
        funnelEvent("optin_submit_error", { placement, reason });
    };

    return (
        <div className="my-8 bg-[#E8F1F8] border border-[#D1E4F0] rounded-lg px-7 py-6 w-full text-[#0D1B2A]">
            <Heading className="text-[16px] font-bold leading-tight m-0">Get new guides and calculators by email</Heading>
            <p className="text-[14px] text-[#3B4A5C] leading-relaxed mt-2 mb-0">
                About once a month, from Shahzaib. Unsubscribe any time. See our <Link href="/privacy" className="underline underline-offset-4 text-[#1F4E6B]">privacy notice</Link>.
            </p>

            {status !== "success" && (
                <form
                    onSubmit={handleSubmit}
                    onFocus={() => {
                        if (!started.current) { started.current = true; funnelEvent("optin_start", { placement }); }
                    }}
                    className="flex flex-col sm:flex-row gap-3 mt-5"
                >
                    <label className="sr-only" htmlFor={`optin-email-${placement}`}>Email address</label>
                    <input
                        id={`optin-email-${placement}`}
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@example.com.au"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={status === "loading"}
                        aria-invalid={status === "error" || undefined}
                        aria-describedby={status === "error" ? `optin-error-${placement}` : undefined}
                        className="flex-1 min-h-[44px] bg-white border border-[#8FAFC4] rounded-md px-4 py-2.5 text-[14px] text-[#0D1B2A] placeholder:text-[#526074] font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6A8F] disabled:opacity-50"
                    />
                    <button
                        type="submit"
                        disabled={status === "loading"}
                        className="min-h-[44px] bg-[#0D1B2A] text-white px-5 py-2.5 rounded-md font-medium hover:bg-[#0D1B2A]/90 transition-colors whitespace-nowrap disabled:bg-[#0D1B2A]/50 text-[14px] shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6A8F]"
                    >
                        {status === "loading" ? "Sending…" : "Email me new guides"}
                    </button>
                </form>
            )}

            <div role="status" aria-live="polite" className="mt-3">
                {status === "success" && (
                    <p className="text-[15px] font-semibold m-0">
                        Thanks, we have your email. If a confirmation email arrives, open it and confirm so the guides can reach you.
                    </p>
                )}
            </div>
            <div role="alert">
                {status === "error" && errorMessage && (
                    <p id={`optin-error-${placement}`} className="text-[#9F1D1D] text-[13px] mt-2 mb-0 font-medium">{errorMessage}</p>
                )}
            </div>
        </div>
    );
}
