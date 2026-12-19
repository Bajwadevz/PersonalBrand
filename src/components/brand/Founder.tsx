import Image from "next/image";
import Link from "next/link";
import { FOUNDER_PHOTO } from "@/lib/site-identity";

const SIZES = { sm: 40, md: 64, lg: 320 } as const;

/**
 * The founder photo slot (round 2 spec 5.0). Renders nothing at all while FOUNDER_PHOTO.src is
 * empty: no placeholder box, no reserved space and no monogram, so the layout is identical to the
 * slot not being there. When a photo is set it renders with explicit width and height (no layout shift).
 */
export function FounderPhoto({ size, priority = false, className = "" }: { size: keyof typeof SIZES; priority?: boolean; className?: string }) {
  if (!FOUNDER_PHOTO.src) return null;
  const px = SIZES[size];
  const round = size !== "lg";
  const width = round ? px : Math.min(px, FOUNDER_PHOTO.width || px);
  const height = round ? px : Math.round(width * 5 / 4);
  return <Image
    src={FOUNDER_PHOTO.src}
    alt={FOUNDER_PHOTO.alt}
    width={width}
    height={height}
    sizes={round ? `${px}px` : "(min-width: 768px) 320px, 80vw"}
    priority={priority}
    className={`founder-photo founder-photo-${size}${className ? ` ${className}` : ""}`}
  />;
}

/** One line under a hero button: who you talk to. Text only while there is no photo. */
export function FounderRow({ className = "" }: { className?: string }) {
  return <p className={`founder-row${className ? ` ${className}` : ""}`}>
    <FounderPhoto size="sm" />
    <span>You talk to Shahzaib, the person who builds it.</span>
    <Link href="/about" data-cta="founder-row">About Shahzaib <span aria-hidden="true">→</span></Link>
  </p>;
}
