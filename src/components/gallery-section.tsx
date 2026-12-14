"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function GallerySection() {
  // Fallback images from your public folder
  const fallbackImages = [
    "/images/gym-interior.png",
    "/images/turf.png",
    "/images/personal-training.png",
    "/images/cafe-interior.png",
    "/images/protein-food.png",
    "/images/service-crossfit.png",
    "/images/service-hiit.png",
    "/images/service-yoga.png",
    "/images/service-zumba.png",
  ];

  return (
    <section className="px-4 md:px-14 py-16 md:py-32 bg-background-elevated">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-accent-lime mb-4 font-medium">Gallery</p>
          <h2 className="font-display text-4xl md:text-6xl">Inside the <span className="italic text-accent-lime">Jungle.</span></h2>
        </motion.div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
          {fallbackImages.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="relative aspect-square rounded-2xl overflow-hidden group border border-border-subtle"
            >
              <Image 
                src={src} 
                alt="Fitness Jungle Gallery" 
                fill 
                sizes="(max-width: 768px) 50vw, 33vw" 
                className="object-cover transition-transform duration-700 group-hover:scale-110" 
                quality={80}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}