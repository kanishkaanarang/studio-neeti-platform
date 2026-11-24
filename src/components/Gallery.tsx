import { galleryItems, INSTAGRAM_URL } from "@/data/gallery";

const tones = ["bg-sand", "bg-gold/30", "bg-coffee/70", "bg-mocha/50"];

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

        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4">
          {galleryItems.map((item, i) => (
            <a
              key={item.id}
              href={item.permalink}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative block aspect-square overflow-hidden rounded-xl ${tones[i % tones.length]}`}
            >
              {item.url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.url}
                  alt={item.caption}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              ) : null}
            </a>
          ))}
        </div>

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
