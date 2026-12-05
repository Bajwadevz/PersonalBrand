import { NextResponse } from 'next/server';

const CONVERTKIT_API_KEY = process.env.CONVERTKIT_API_KEY;
const CONVERTKIT_FORM_ID = process.env.CONVERTKIT_FORM_ID;

/**
 * Optional Kit tag per placement, from KIT_TAG_IDS, a JSON object such as
 * {"roi-calculator": 1234567}. A missing, invalid or unmapped value means no tag,
 * so the subscribe call works exactly as before.
 */
function tagFor(placement: unknown): number | undefined {
    if (typeof placement !== 'string' || !/^[a-z0-9-]{1,40}$/.test(placement)) return undefined;
    const raw = process.env.KIT_TAG_IDS;
    if (!raw) return undefined;
    try {
        const map: unknown = JSON.parse(raw);
        if (!map || typeof map !== 'object' || Array.isArray(map)) return undefined;
        const id = Number((map as Record<string, unknown>)[placement]);
        return Number.isInteger(id) && id > 0 ? id : undefined;
    } catch {
        console.error('KIT_TAG_IDS is not valid JSON; subscribing without a tag');
        return undefined;
    }
}

export async function POST(request: Request) {
    try {
        const { email, placement } = await request.json();

        if (typeof email !== 'string' || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return NextResponse.json(
                { error: 'Valid email address is required' },
                { status: 400 }
            );
        }

        if (!CONVERTKIT_API_KEY || !CONVERTKIT_FORM_ID) {
            console.error('ConvertKit env vars not configured');
            return NextResponse.json(
                { error: 'Service temporarily unavailable' },
                { status: 503 }
            );
        }

        const tag = tagFor(placement);
        const ckRes = await fetch(
            `https://api.convertkit.com/v3/forms/${CONVERTKIT_FORM_ID}/subscribe`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    api_key: CONVERTKIT_API_KEY,
                    email,
                    // Kit v3 form subscribe accepts an array of tag ids.
                    ...(tag ? { tags: [tag] } : {}),
                }),
            }
        );

        if (!ckRes.ok) {
            const errorData = await ckRes.json().catch(() => ({}));
            console.error('ConvertKit subscription error:', errorData);
            return NextResponse.json(
                { error: 'Failed to subscribe. Please try again later.' },
                { status: 500 }
            );
        }

        return NextResponse.json(
            { message: 'Subscribed' },
            { status: 200 }
        );

    } catch (err) {
        console.error('Subscription error:', err);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
