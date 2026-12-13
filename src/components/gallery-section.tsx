import Image from "next/image";
import { db } from "@/lib/db";
import { gallery } from "@/db/schema";
import { eq, asc } from "drizzle-orm";
import Reveal from "@/components/motion/Reveal";

export default async function GallerySection() {
  const images = await db
    .select()
    .from(gallery)
    .where(eq(gallery.visible, true))
    .orderBy(asc(gallery.sortOrder));

  // Filter out any slots that don't have an image uploaded yet
  const validImages = images.filter((img) => img.imageUrl && img.imageUrl.trim() !== "");

  if (validImages.length === 0) return null;

  return (
    <section className="px-4 md:px-14 py-16 md:py-32 bg-background-elevated border-y border-border-subtle">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-accent-lime mb-4 md:mb-5 font-medium">Gallery</p>
          <h2 className="font-display text-3xl md:text-6xl leading-[1.02] mb-12">
            Inside the <span className="italic text-accent-lime">jungle.</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 auto-rows-[150px] md:auto-rows-[250px]">
          {validImages.map((img, i) => (
            <div 
              key={img.id} 
              className={`relative rounded-2xl overflow-hidden group ${
                i === 0 || i === 3 ? "row-span-2 col-span-1 md:col-span-1" : ""
              }`}
            >
              <Image 
                src={img.imageUrl} 
                alt={img.altText || "Gym Gallery"} 
                fill 
                sizes="(max-width: 768px) 50vw, 33vw" 
                className="object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}