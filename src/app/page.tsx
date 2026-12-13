import Image from "next/image";
import { siteConfig } from "@/lib/seo";
import Reveal from "@/components/motion/Reveal";
import Magnetic from "@/components/motion/Magnetic";
import GallerySection from "@/components/gallery-section";
import ServicesSection from "@/components/services-section";

const CAFE_IMG = "/images/cafe-interior.png";
const FOOD_IMG = "/images/protein-food.png"; 
const GYM_FALLBACK = "/images/gym-interior.png";

export default function HomePage() {
  return (
    <main className="bg-background text-foreground overflow-x-hidden">
      <div className="grain-overlay" aria-hidden />

      <section className="relative h-[92svh] min-h-[600px] w-full overflow-hidden bg-black">
        {/* Added preload="none" and poster to make the site load instantly */}
        <video autoPlay loop muted playsInline preload="none" poster={GYM_FALLBACK} className="absolute inset-0 w-full h-full object-cover opacity-60">
          <source src="/videos/hero-video.mp4" type="video/mp4" />
        </video>
        
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/30 to-transparent" />

        <div className="relative z-10 h-full flex items-end px-4 md:px-14 pb-16 md:pb-24">
          <div className="max-w-3xl">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-accent-lime mb-4 md:mb-6 font-medium">
              Strength · Functional · Nutrition
            </p>
            
            <h1 className="font-display text-5xl sm:text-6xl md:text-8xl lg:text-9xl tracking-tight pr-4 pb-4">
              <span className="block"><span className="block">Train wild.</span></span>
              <span className="block mt-2"><span className="block italic text-accent-lime">Live strong.</span></span>
            </h1>
            
            <Reveal delay={700}>
              <p className="mt-2 md:mt-4 max-w-xl text-sm md:text-lg text-foreground-muted leading-relaxed">{siteConfig.description}</p>
            </Reveal>
            <Reveal delay={900} className="mt-7 md:mt-10 flex flex-wrap gap-3">
              <Magnetic strength={0.2}>
                <a href="#pricing" className="inline-block px-6 md:px-8 py-3 md:py-4 rounded-full bg-accent-lime text-background font-semibold text-sm md:text-base hover:bg-accent-lime-soft transition-colors">
                  Start training
                </a>
              </Magnetic>
              <a href="/cafe" className="px-6 md:px-8 py-3 md:py-4 rounded-full border border-foreground/20 hover:border-accent-lime transition-colors font-medium text-sm md:text-base backdrop-blur-sm">
                Explore café
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative border-y border-border-subtle py-3 md:py-6 overflow-hidden bg-background-elevated">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div key={k} className="flex items-center gap-8 md:gap-12 px-4 md:px-6 text-[10px] md:text-sm uppercase tracking-[0.3em] text-foreground-muted whitespace-nowrap">
              <span>Powerlifting</span><span className="text-accent-lime">✦</span>
              <span>Olympic Lifting</span><span className="text-accent-lime">✦</span>
              <span>Functional Fitness</span><span className="text-accent-lime">✦</span>
              <span>Recovery</span><span className="text-accent-lime">✦</span>
              <span>Clean Fuel</span><span className="text-accent-lime">✦</span>
            </div>
          ))}
        </div>
      </section>

      <section id="gym" className="relative px-4 md:px-14 py-16 md:py-32 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 lg:gap-24 items-center">
          <Reveal variant="left">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-accent-lime mb-4 md:mb-5 font-medium">The Gym</p>
            <h2 className="font-display text-3xl md:text-6xl leading-[1.02]">
              Built for the ones who <span className="italic text-accent-lime">show up.</span>
            </h2>
            <p className="mt-5 md:mt-8 text-sm md:text-lg text-foreground-muted leading-relaxed">
              Free weights, power racks, turf lanes, and functional rigs — laid out for real training.
            </p>
            <ul className="mt-6 md:mt-10 space-y-2.5 md:space-y-4 text-sm">
              {["24/7 member access", "Certified strength coaches", "Turf & sled lanes", "Recovery + mobility zone"].map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-lime shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal variant="right" delay={150}>
            <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden group bg-background-elevated border border-border-subtle">
              {/* Added preload="none" for the chalk video */}
              <video autoPlay loop muted playsInline preload="none" className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700">
                <source src="/videos/chalk-video.mp4" type="video/mp4" />
              </video>
            </div>
          </Reveal>
        </div>
      </section>

      <ServicesSection />

      <section id="cafe" className="px-4 md:px-14 py-16 md:py-32">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          <Reveal variant="left">
            <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden bg-background-elevated border border-border-subtle group cursor-pointer">
              <Image src={CAFE_IMG} alt="Café" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-1000 group-hover:scale-110" quality={80} />
            </div>
          </Reveal>
          <Reveal variant="right">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-accent-lime mb-4 md:mb-5 font-medium">The Café</p>
            <h2 className="font-display text-3xl md:text-6xl leading-[1.02]">
              Fuel that <span className="italic text-accent-lime">earns</span> its place.
            </h2>
            <p className="mt-5 md:mt-8 text-sm md:text-lg text-foreground-muted leading-relaxed">
              Protein pancakes, chickpea chilla, and clean nutrition — macros on every item.
            </p>
            
            <div className="mt-6 md:mt-10 relative w-full aspect-[4/3] md:aspect-[16/9] rounded-3xl overflow-hidden group bg-background-elevated border border-border-subtle cursor-pointer">
              <Image src={FOOD_IMG} alt="Protein Meal" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110" quality={80} />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5">
                <p className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-accent-lime mb-1">Fresh in-house</p>
                <p className="font-display text-lg md:text-2xl text-foreground">Daily nutrition</p>
              </div>
            </div>
            
            <Magnetic strength={0.2}>
              <a href="/cafe" className="inline-block mt-5 md:mt-8 px-6 md:px-8 py-3 md:py-4 rounded-full bg-accent-lime text-background font-semibold text-sm md:text-base hover:bg-accent-lime-soft transition">
                View the menu
              </a>
            </Magnetic>
          </Reveal>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="px-4 md:px-14 py-16 md:py-32 bg-background-elevated">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-accent-lime mb-4 md:mb-5 font-medium">Membership</p>
            <h2 className="font-display text-3xl md:text-6xl leading-[1.02] max-w-3xl">
              Pick your <span className="italic text-accent-lime">intensity.</span>
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6 mt-8 md:mt-16">
            {[
              { name: "Open Gym", price: "1,499", period: "mo", features: ["Full gym access", "Café 10% off", "Locker + shower"], accent: false },
              { name: "Coached", price: "3,999", period: "mo", features: ["Everything in Open Gym", "4 coached sessions / mo", "Nutrition starter plan", "Café 20% off"], accent: true },
              { name: "Elite", price: "7,499", period: "mo", features: ["Everything in Coached", "Weekly 1:1 training", "Custom meal plan", "Free daily shake"], accent: false },
            ].map((p, i) => (
              <Reveal key={p.name} delay={i * 150}>
                <div className={`rounded-3xl p-5 md:p-10 border h-full ${p.accent ? "border-accent-lime bg-background-soft" : "border-border-subtle bg-background"}`}>
                  <h3 className="text-lg md:text-xl font-semibold">{p.name}</h3>
                  <p className="mt-3 md:mt-6 font-display text-3xl md:text-5xl">
                    ₹{p.price}
                    <span className="text-sm md:text-base font-sans font-normal text-foreground-muted">/{p.period}</span>
                  </p>
                  <ul className="mt-5 md:mt-8 space-y-2 md:space-y-3 text-sm">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-lime shrink-0" />
                        <span className="text-foreground-muted">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <a href={`/apply?plan=${encodeURIComponent(p.name)}`} className={`block text-center mt-6 md:mt-10 rounded-full py-3 md:py-3.5 px-6 font-semibold transition-colors ${p.accent ? "bg-accent-lime text-background hover:bg-accent-lime-soft" : "border border-accent-lime/40 hover:border-accent-lime"}`}>
                    Join {p.name}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <GallerySection />
    </main>
  );
}