import { services } from "@/data/services";

export default function Services() {
  const featured = services.filter((s) => s.featured);
  const others = services.filter((s) => !s.featured);

  return (
    <section className="bg-cream px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-center text-sm tracking-[0.3em] text-gold-deep">
          WHAT WE DO
        </p>
        <h2 className="text-center text-3xl sm:text-5xl">
          Stories for every chapter
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {featured.map((s) => (
            <article
              key={s.slug}
              className="rounded-2xl bg-espresso p-8 text-cream sm:p-10"
            >
              <h3 className="text-2xl text-gold sm:text-3xl">{s.title}</h3>
              <p className="mt-4 text-cream/75">{s.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((s) => (
            <article
              key={s.slug}
              className="rounded-2xl border border-gold/40 bg-sand p-6"
            >
              <h3 className="text-xl">{s.title}</h3>
              <p className="mt-3 text-sm text-mocha">{s.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
