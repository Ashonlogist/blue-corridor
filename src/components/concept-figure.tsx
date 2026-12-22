import Image from "next/image";

type ConceptFigureProps = {
  src: string;
  alt: string;
  subject: string;
  caption: string;
  title?: string;
  priority?: boolean;
  sizes?: string;
};

// Keep the full study in view on phones: captions sit outside the image so
// they don't hide a wheelhouse, roofline, face or the work being depicted.
export function ConceptFigure({
  src,
  alt,
  subject,
  caption,
  title,
  priority = false,
  sizes = "(min-width: 1280px) 570px, (min-width: 1024px) 46vw, (min-width: 704px) 672px, 100vw",
}: ConceptFigureProps) {
  return (
    <figure className="relative mx-auto my-0 w-full min-w-0 max-w-2xl overflow-hidden rounded-2xl border border-forest/15 bg-[#0b2d32] text-white">
      <div className="relative aspect-[5/4] w-full">
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
      </div>
      <figcaption className="border-t border-white/10 px-5 py-4 sm:px-6">
        <p className="m-0 text-[10px] font-extrabold uppercase tracking-[0.12em] text-leaf">{subject} · AI-generated concept</p>
        {title && <p className="mb-0 mt-2 text-lg font-bold leading-snug">{title}</p>}
        <p className="mb-0 mt-1.5 text-xs leading-5 text-white/75">{caption}</p>
      </figcaption>
    </figure>
  );
}
