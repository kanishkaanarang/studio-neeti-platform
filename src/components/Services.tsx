import { services } from "@/data/services";
import ServiceCard from "@/components/ServiceCard";
import { GRAIN } from "@/lib/grain";
import { WHATSAPP_NUMBER } from "@/data/site";

const TALK_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hello Studio Neeti, I am not sure which shoot I need. Could we talk?"
)}`;

const frame = (s: (typeof services)[number]) =>
  `FRAME ${String(services.indexOf(s) + 1).padStart(2, "0")}`;

export default function Services() {
  const featured = services.filter((s) => s.featured);
  const others = services.filter((s) => !s.featured);

  return (
    <section className="relative overflow-hidden bg-sand px-5 py-20 sm:py-24">
      {/* Very faint film grain */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.1] mix-blend-multiply"
        style={{ backgroundImage: GRAIN }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <p className="mb-3 text-center text-sm tracking-[0.3em] text-gold-deep">
          WHAT WE DO
        </p>
        <h2 className="text-center text-3xl sm:text-5xl">
          Stories for every chapter
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {featured.map((s, i) => (
            <ServiceCard
              key={s.slug}
              label={frame(s)}
              title={s.title}
              description={s.description}
              featured
              delay={i * 0.1}
            />
          ))}
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((s, i) => (
            <ServiceCard
              key={s.slug}
              label={frame(s)}
              title={s.title}
              description={s.description}
              delay={i * 0.08}
            />
          ))}
          <ServiceCard
            label="NOT SURE YET?"
            title="Tell us your story"
            description="Describe the occasion and we will suggest the right kind of shoot."
            href={TALK_LINK}
            linkText="CHAT ON WHATSAPP"
            delay={others.length * 0.08}
          />
        </div>
      </div>
    </section>
  );
}
