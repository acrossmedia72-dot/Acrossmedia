import Image from "next/image";
import { isFilled, PhBox, SHOW_PLACEHOLDERS } from "@/lib/placeholder";

/** next/image when the src is real; a labelled placeholder box in preview; nothing in production. */
export function Media({
  src,
  alt,
  label,
  className = "",
  sizes = "(min-width: 1024px) 33vw, 100vw",
  fill = true,
  width,
  height,
  priority = false,
}: {
  src: string;
  alt: string;
  label?: string;
  className?: string;
  sizes?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
}) {
  if (isFilled(src) && isFilled(alt)) {
    return fill ? (
      <Image src={src} alt={alt} fill sizes={sizes} className={`object-cover ${className}`} priority={priority} />
    ) : (
      <Image src={src} alt={alt} width={width} height={height} sizes={sizes} className={className} priority={priority} />
    );
  }
  if (!SHOW_PLACEHOLDERS) return null;
  return <PhBox label={label ?? src} className={`${fill ? "absolute inset-0" : ""} ${className}`} />;
}
