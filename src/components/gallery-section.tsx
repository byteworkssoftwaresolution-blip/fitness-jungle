"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Reveal from "@/components/motion/Reveal";

type GalleryItem = {
  id: string;
  imageUrl: string;
  altText: string;
};

export default function GallerySection() {
  const [images, setImages] = useState<GalleryItem[]>([]);

  useEffect(() => {
    fetch("/api/gallery")
      .then((res) => res.json())
      .then((data) => setImages(data))
      .catch(() => {});
  }, []);

  if (images.length === 0) return null;

  return (
    <section id="gallery" className="px-4 md:px-14 py-16 md:py-32 bg-background-elevated">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-accent-lime mb-4 md:mb-5 font-medium">Gallery</p>
          <h2 className="font-display text-3xl md:text-6xl leading-[1.02]">Inside the <span className="italic text-accent-lime">Jungle.</span></h2>
        </Reveal>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6 mt-8 md:mt-16">
          {images.map((img) => (
            <Reveal key={img.id}>
              <div className="relative aspect-square rounded-2xl overflow-hidden group border border-border-subtle">
                <Image 
                  src={img.imageUrl} 
                  alt={img.altText || "Fitness Jungle Gallery"} 
                  fill 
                  sizes="(max-width: 768px) 50vw, 33vw" 
                  className="object-cover transition-transform duration-700 group-hover:scale-110" 
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}