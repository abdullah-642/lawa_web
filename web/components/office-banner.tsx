import { officeFor } from "@/lib/office";

/**
 * The band that sits between an article's head and its first paragraph.
 * Not a portfolio frame: it carries no project name and no caption.
 */
export function OfficeBanner({ slug }: { slug: string }) {
  const shot = officeFor(slug);
  return (
    <div className="banner">
      <img
        src={`/office/${shot.stem}-1600.jpg`}
        srcSet={`/office/${shot.stem}-960.jpg 960w, /office/${shot.stem}-1600.jpg 1600w`}
        sizes="(max-width: 64rem) 100vw, 1100px"
        alt={shot.alt}
        width={1600}
        height={905}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}
