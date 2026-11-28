import { galleryItems, INSTAGRAM_URL } from "@/data/gallery";
import GalleryBoard from "@/components/GalleryBoard";

export default function Gallery() {
  return (
    <section className="bg-sand/50 px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-center text-sm tracking-[0.3em] text-gold-deep">
          RECENT WORK
        </p>
        <h2 className="text-center text-3xl sm:text-5xl">
          Fresh from the studio
        </h2>

        <GalleryBoard items={galleryItems} />

        <div className="mt-10 text-center">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full border border-gold-deep px-8 py-3 text-sm tracking-widest text-gold-deep transition hover:bg-gold-deep hover:text-cream"
          >
            FOLLOW @STUDIO.NEETI
          </a>
        </div>
      </div>
    </section>
  );
}
