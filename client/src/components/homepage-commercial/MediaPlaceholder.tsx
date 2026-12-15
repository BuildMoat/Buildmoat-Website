import type { ReactNode } from "react";

type MediaPlaceholderProps = {
  kind: "video" | "image";
  title: string;
  caption?: ReactNode;
  className?: string;
  testId: string;
  mediaSrc?: string;
  mediaAlt?: string;
  loading?: "eager" | "lazy";
};

export default function MediaPlaceholder({
  kind,
  title,
  caption,
  className = "",
  testId,
  mediaSrc,
  mediaAlt,
  loading = "lazy",
}: MediaPlaceholderProps) {
  return (
    <figure
      className={`${mediaSrc ? "relative aspect-[8/5] w-full overflow-hidden border border-current/15 bg-current/[.035] p-0" : "group relative flex min-h-[220px] flex-col justify-between overflow-hidden border border-current/15 bg-current/[.035] p-5 sm:min-h-[280px] md:p-7"} ${className}`}
      data-testid={testId}
      aria-label={mediaSrc ? undefined : `${kind === "video" ? "Video" : "Screenshot"} placeholder: ${title}. Awaiting actual Northvale demo capture.`}
    >
      {mediaSrc ? (
        <img
          src={mediaSrc}
          alt={mediaAlt || title}
          width={960}
          height={600}
          loading={loading}
          className="block h-full w-full object-contain"
        />
      ) : (
        <>
          <div aria-hidden="true" className="absolute inset-4 border border-current/[.08]" />
          <div className="relative flex items-center justify-between gap-4">
            <span className="font-mono text-[9px] uppercase tracking-[.18em] opacity-55">
              {kind === "video" ? "Demo recording" : "Product screenshot"}
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[.14em] opacity-45">Capture pending</span>
          </div>
          <div className="relative mx-auto flex w-full max-w-xs flex-col items-center py-5 text-center">
            <span
              aria-hidden="true"
              className="mb-5 flex h-12 w-12 items-center justify-center border border-current/25 font-mono text-sm opacity-60"
            >
              {kind === "video" ? "▶" : "＋"}
            </span>
            <p className="text-sm font-medium">{title}</p>
            <p className="mt-2 max-w-[250px] text-xs leading-5 opacity-50">
              Awaiting actual Northvale demo captures
            </p>
          </div>
          <figcaption className="relative border-t border-current/15 pt-3 text-[11px] leading-5 opacity-60">
            {caption || "Reserved for an approved product capture. No conceptual UI shown."}
          </figcaption>
        </>
      )}
    </figure>
  );
}
