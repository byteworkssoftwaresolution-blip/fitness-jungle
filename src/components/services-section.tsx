"use client";

import Image from "next/image";
import { useState } from "react";
import Reveal from "@/components/motion/Reveal";

const SERVICES = [
  { name: "CrossFit", desc: "High-intensity functional movement.", img: "/images/service-crossfit.png" },
  { name: "Yoga", desc: "Mobility, breath, and recovery.", img: "/images/service-yoga.png" },
  { name: "Personal Training", desc: "Private coaching, programmed for your goals.", img: "/images/personal-training.png" }, 
  { name: "Zumba", desc: "Dance-based cardio.", img: "/images/service-zumba.png" }, 
  { name: "HIIT", desc: "Short, brutal, effective.", img: "/images/service-hiit.png" }, 
  { name: "Nutrition", desc: "1:1 plans built around your training.", img: "/images/service-nutrition.png" }, 
  { name: "Turf Training", desc: "Sled pushes and agility work.", img: "/images/turf.png" }, 
];

export default function ServicesSection() {
  const [activeService, setActiveService] = useState(0);

  return (
    <section id="services" className="px-4 md:px-14 py-16 md:py-32 bg-background-elevated border-y border-border-subtle">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 md:gap-24 items-start">
        <div>
          <Reveal>
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-accent-lime mb-4 md:mb-5 font-medium">Services</p>
            <h2 className="font-display text-3xl md:text-6xl leading-[1.02] mb-8 md:mb-12">
              Everything under <span className="italic text-accent-lime">one roof.</span>
            </h2>
          </Reveal>
          
          <div className="flex flex-col border-t border-border-subtle">
            {SERVICES.map((s, i) => (
              <div
                key={s.name}
                onClick={() => setActiveService(i)}
                onMouseEnter={() => setActiveService(i)}
                className={`group border-b border-border-subtle py-4 md:py-6 cursor-pointer transition-colors ${activeService === i ? "text-accent-lime" : "text-foreground hover:text-accent-lime"}`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl md:text-3xl font-medium">{s.name}</h3>
                  <span className="text-xs md:text-sm text-foreground-muted group-hover:text-accent-lime transition-colors">0{i + 1}</span>
                </div>
                <p className={`mt-1 md:mt-2 text-xs md:text-sm text-foreground-muted max-w-md transition-opacity ${activeService === i ? "opacity-100" : "opacity-60"}`}>
                  {s.desc}
                </p>

                <div className={`md:hidden overflow-hidden transition-all duration-500 rounded-xl ${activeService === i ? "max-h-64 mt-4 opacity-100" : "max-h-0 opacity-0"}`}>
                  <img src={s.img} alt={s.name} className="w-full h-auto aspect-video object-cover rounded-xl" loading="lazy" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative aspect-[4/5] rounded-3xl overflow-hidden hidden md:block sticky top-32 bg-background border border-border-subtle shadow-2xl">
          {SERVICES.map((s, i) => (
            <div
              key={s.name}
              className={`absolute inset-0 transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                activeService === i ? "opacity-100 scale-100 z-10" : "opacity-0 scale-105 z-0 pointer-events-none"
              }`}
            >
              <Image src={s.img} alt={s.name} fill sizes="50vw" className="object-cover" />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent pointer-events-none z-20" />
        </div>
      </div>
    </section>
  );
}