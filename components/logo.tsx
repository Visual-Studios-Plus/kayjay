import Image from "next/image";
import Link from "next/link";

export function Logo({
  className = "",
  imageClassName = "",
  wordmarkClassName = "",
  widthClassName = "w-[112px] md:w-[136px]",
  priority = false,
  showWordmark = true,
}: {
  className?: string;
  imageClassName?: string;
  wordmarkClassName?: string;
  widthClassName?: string;
  priority?: boolean;
  showWordmark?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="KayJay Hotels — home"
      className={`group inline-flex flex-col items-start gap-1 ${className}`}
    >
      {/* The supplied mark has white "HOTELS" artwork baked in; crop it so the
          wordmark below can take the colour of its background. */}
      <span
        className={`relative block overflow-hidden ${widthClassName}`}
        style={{ aspectRatio: "1567 / 545" }}
      >
        <Image
          src="/images/logo.png"
          alt="KayJay Hotels"
          width={1567}
          height={638}
          priority={priority}
          className={`absolute inset-x-0 top-0 h-auto w-full ${imageClassName}`}
        />
      </span>
      {showWordmark && (
        <span
          className={`pl-0.5 text-[8px] font-medium uppercase tracking-[0.46em] transition-opacity duration-300 group-hover:opacity-70 ${wordmarkClassName}`}
        >
          Hotels
        </span>
      )}
    </Link>
  );
}
