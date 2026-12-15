/**
 * Picture: every image, in one of a few fixed ratios.
 *
 * The frame holds its ratio before the file arrives, so nothing on the page moves when it does.
 * The ratio is a token, never a number written at the call site. `alt` is required: an empty
 * string is a decision (decoration), a missing one is a mistake.
 */
import type { tokens } from "@/tokens/tokens";

export type PictureRatio = keyof typeof tokens.aspect;

/** One class per ratio token. A ratio added or removed in tokens.ts is a type error here. */
const RATIO_CLASS: Record<PictureRatio, string> = {
  landscape: "aspect-landscape",
  portrait: "aspect-portrait",
  square: "aspect-square",
};

export type PictureProps = {
  src: string;
  alt: string;
  ratio: PictureRatio;
  /** Passed to the browser so it can pick a file for the width the picture is drawn at. */
  sizes?: string;
  srcSet?: string;
  /** Only for the one picture at the top of a page. Everything else loads when it is near. */
  lead?: boolean;
};

export function Picture({ src, alt, ratio, sizes, srcSet, lead = false }: PictureProps) {
  return (
    <div className={`w-full overflow-hidden bg-panel ${RATIO_CLASS[ratio]}`}>
      <img
        src={src}
        alt={alt}
        sizes={sizes}
        srcSet={srcSet}
        loading={lead ? "eager" : "lazy"}
        decoding="async"
        className="size-full object-cover"
      />
    </div>
  );
}
