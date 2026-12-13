"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

type GalleryItem = {
  id: string;
  imageUrl: string;
  altText: string;
};

export default function GallerySection() {
  const [images, setImages] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch real images from your API/Database
    fetch("/api/gallery")
      .then((res) => res.json())
      .then((data) => {
        setImages(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load gallery", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="py-20 text-center text-foreground-muted">Loading gallery...</div>;
  if (images.length === 0) return null;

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
          {images.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="relative aspect-square rounded-2xl overflow-hidden group border border-border-subtle"
            >
              <Image 
                src={img.imageUrl} 
                alt={img.altText || "Fitness Jungle"} 
                fill 
                sizes="(max-width: 768px) 50vw, 33vw" 
                className="object-cover transition-transform duration-700 group-hover:scale-110" 
                quality={75}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}