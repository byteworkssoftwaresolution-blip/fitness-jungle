"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Reveal from "@/components/motion/Reveal";

type Service = {
  id: string;
  name: string;
  description: string;
  imageUrl: string | null;
};

export default function ServicesSection() {
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    fetch("/api/services")
      .then((res) => res.json())
      .then((data) => setServices(data))
      .catch(() => {});
  }, []);

  if (services.length === 0) return null;

  return (
    <section id="services" className="px-4 md:px-14 py-16 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-accent-lime mb-4 md:mb-5 font-medium">Services</p>
          <h2 className="font-display text-3xl md:text-6xl leading-[1.02] max-w-3xl">
            Everything under <span className="italic text-accent-lime">one roof.</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mt-8 md:mt-16">
          {services.map((s) => (
            <Reveal key={s.id}>
              <div className="rounded-2xl border border-border-subtle bg-background-elevated overflow-hidden h-full hover:border-accent-lime/50 transition-colors">
                {s.imageUrl && (
                  <div className="relative aspect-[16/10] w-full">
                    <Image src={s.imageUrl} alt={s.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" quality={80} />
                  </div>
                )}
                <div className="p-5 md:p-6">
                  <h3 className="text-lg font-semibold">{s.name}</h3>
                  <p className="mt-2 text-sm text-foreground-muted">{s.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}