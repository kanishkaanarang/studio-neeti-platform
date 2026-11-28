import Image from "next/image";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import EnquiryForm from "@/components/EnquiryForm";

import { WHATSAPP_NUMBER } from "@/data/site";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hello Studio Neeti, I would like to know more about your photography and films."
)}`;

function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-gold/30 bg-espresso">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Image
          src="/logo.png"
          alt="Studio Neeti Photography & Films"
          width={2172}
          height={724}
          className="h-10 w-auto sm:h-12"
          priority
        />
        <a
          href={WHATSAPP_LINK}
          className="rounded-full border border-gold px-5 py-2 text-sm tracking-widest text-gold transition hover:bg-gold hover:text-espresso"
        >
          ENQUIRE
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="bg-espresso px-5 py-24 text-center sm:py-32">
      <p className="mb-4 text-xs tracking-[0.2em] text-gold sm:text-sm sm:tracking-[0.35em]">
        PHOTOGRAPHY &amp; FILMS · NEW DELHI
      </p>
      <h1 className="mx-auto max-w-3xl text-4xl text-cream sm:text-6xl">
        Moments worth keeping, told with care.
      </h1>
      <p className="mx-auto mt-6 max-w-xl text-cream/75">
        Weddings, pre-wedding shoots, portraits and events, captured across India
        by Studio Neeti.
      </p>
      <a
        href={WHATSAPP_LINK}
        className="mt-10 inline-block rounded-full bg-gold px-8 py-3 text-sm tracking-widest text-espresso transition hover:bg-cream"
      >
        PLAN YOUR SHOOT
      </a>
    </section>
  );
}

function Contact() {
  return (
    <section className="bg-sand px-5 py-20 text-center">
      <h2 className="text-3xl sm:text-4xl">Let&apos;s talk about your story</h2>
      <p className="mx-auto mt-4 max-w-lg text-mocha">
        Tell us what you have in mind and we will send you a personal quotation.
      </p>
      <div className="mt-8 flex flex-col items-center gap-3 text-coffee">
        <a href={WHATSAPP_LINK} className="text-gold-deep underline">
          WhatsApp: +91 98732 78736
        </a>
        <p>5/108 Subhash Nagar, New Delhi, 110027</p>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Services />
      <Gallery />
      <EnquiryForm />
      <Contact />
    </main>
  );
}