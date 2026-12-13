"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

type Service = {
  id: string;
  name: string;
  description: string;
  imageUrl: string | null;
};

export default function ServicesSection() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/services")
      .then((res) => res.json())
      .then((data) => {
        setServices(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load services", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="py-20 text-center text-foreground-muted">Loading services...</div>;
  if (services.length === 0) return null;

  return (
    <section id="services" className="px-4 md:px-14 py-16 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-accent-lime mb-4 font-medium">Services</p>
          <h2 className="font-display text-4xl md:text-6xl max-w-3xl">Everything under <span className="italic text-accent-lime">one roof.</span></h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="rounded-3xl border border-border-subtle bg-background-elevated overflow-hidden group hover:border-accent-lime/50 transition-colors"
            >
              {s.imageUrl && (
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image src={s.imageUrl} alt={s.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-110" quality={80} />
                </div>
              )}
              <div className="p-5 md:p-6">
                <h3 className="text-lg font-semibold">{s.name}</h3>
                <p className="mt-2 text-sm text-foreground-muted">{s.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}