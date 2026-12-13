"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import OrderForm from "./order-form";
import { motion } from "framer-motion";

type Variant = { id: string; name: string; priceCents: number };
type Item = { id: string; name: string; description: string; priceCents: number; categoryId: string | null; imageUrl: string | null; variants: Variant[] };
type Category = { id: string; name: string };

export default function CafePageClient({ initialItems, categories }: { initialItems: Item[], categories: Category[] }) {
  const [cart, setCart] = useState<Record<string, { item: Item; variant?: Variant; quantity: number }>>({});

  function updateQty(item: Item, variant: Variant | undefined, delta: number) {
    // Unique key: if it has a variant, combine item ID and variant ID
    const key = variant ? `${item.id}-${variant.id}` : item.id;
    
    setCart(prev => {
      const curr = prev[key] || { item, variant, quantity: 0 };
      const newQty = Math.max(0, curr.quantity + delta);
      
      if (newQty === 0) {
        const next = { ...prev };
        delete next[key];
        return next;
      }
      return { ...prev, [key]: { ...curr, quantity: newQty } };
    });
  }

  function getQty(itemId: string, variantId?: string) {
    const key = variantId ? `${itemId}-${variantId}` : itemId;
    return cart[key]?.quantity || 0;
  }

  const categorized = useMemo(() => {
    return categories.map(cat => ({
      ...cat,
      items: initialItems.filter(i => i.categoryId === cat.id)
    })).filter(c => c.items.length > 0);
  }, [categories, initialItems]);

  const uncategorized = useMemo(() => {
    return initialItems.filter(i => !i.categoryId || !categories.find(c => c.id === i.categoryId));
  }, [initialItems, categories]);

  return (
    <main className="min-h-screen bg-background text-foreground pb-32">
      <div className="grain-overlay" aria-hidden />

      {/* Zavian's Kitchen Brand Header */}
      <section className="relative pt-12 pb-8 md:pt-16 md:pb-12 bg-[#0a0a0a] overflow-hidden border-b border-[#d4af37]/20">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#d4af37] via-transparent to-transparent pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-4 md:px-14 flex flex-col md:flex-row items-center md:items-end justify-between gap-8 md:gap-4">
          <div className="text-center md:text-left flex-shrink-0">
            <div className="relative inline-block">
              <h1 className="font-display text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-[#fdfbf7] via-[#d4af37] to-[#aa8324] drop-shadow-[0_2px_10px_rgba(212,175,55,0.3)] tracking-wider">
                Zavian&apos;s
              </h1>
              <div className="flex items-center gap-4 mt-2 justify-center md:justify-start">
                <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#d4af37]" />
                <p className="text-xs md:text-sm uppercase tracking-[0.4em] text-[#d4af37] font-medium">Kitchen</p>
                <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#d4af37]" />
              </div>
            </div>
            <p className="mt-4 text-xs uppercase tracking-[0.2em] text-foreground-muted/60">Non Veg • Fresh • Authentic</p>
          </div>
          <div className="text-center md:text-right flex-shrink-0">
            <p className="font-display italic text-xl md:text-2xl text-[#d4af37] leading-tight drop-shadow-sm">Freshly Made</p>
            <p className="font-display italic text-xl md:text-2xl text-[#d4af37] leading-tight drop-shadow-sm">Rich in Flavour</p>
            <p className="font-display italic text-sm md:text-base text-[#d4af37]/80 mt-1 flex items-center justify-center md:justify-end gap-1">Made with Love <span className="text-[10px]">♥</span></p>
          </div>
        </div>
      </section>

      <section className="relative px-4 md:px-14 pt-12 md:pt-20 pb-12 md:pb-16 max-w-6xl mx-auto">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-foreground-muted hover:text-accent-lime transition mb-8">
          <span>←</span> Back to Home
        </Link>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-accent-lime mb-4 font-medium">The Café</p>
            <h2 className="font-display text-4xl md:text-6xl leading-[0.95] tracking-tight">Fuel that <span className="italic text-accent-lime">earns</span> its place.</h2>
          </div>
        </div>
        <p className="mt-6 max-w-2xl text-base md:text-lg text-foreground-muted leading-relaxed">Made in-house. Macros on every item. Order for pickup via WhatsApp.</p>
      </section>

      {initialItems.length === 0 ? (
        <section className="px-4 md:px-14 pb-32 max-w-6xl mx-auto">
          <div className="rounded-3xl border border-border-subtle bg-background-elevated p-12 text-center">
            <p className="text-foreground-muted">The menu is being prepared. Check back soon.</p>
          </div>
        </section>
      ) : (
        <>
          {categorized.map((cat) => (
            <section key={cat.id} className="px-4 md:px-14 pb-12 md:pb-16 max-w-6xl mx-auto">
              <div className="flex items-center gap-3 mb-6 md:mb-8">
                <h2 className="font-display text-3xl md:text-4xl">{cat.name}<span className="text-accent-lime">.</span></h2>
                <div className="h-[1px] flex-1 bg-border-subtle" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                {cat.items.map((item) => (
                  <motion.article 
                    key={item.id} 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="rounded-2xl border border-border-subtle bg-background-elevated overflow-hidden hover:border-accent-lime/50 transition-colors h-full flex flex-col"
                  >
                    {item.imageUrl && (
                      <div className="relative aspect-[16/10] w-full shrink-0">
                        <Image src={item.imageUrl} alt={item.name} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" quality={80} />
                      </div>
                    )}
                    <div className="p-5 md:p-6 flex-1 flex flex-col">
                      <div className="flex justify-between items-start gap-4">
                        <h3 className="text-lg font-semibold">{item.name}</h3>
                        {item.variants.length === 0 && (
                          <span className="text-accent-lime font-mono whitespace-nowrap">₹{(item.priceCents / 100).toFixed(0)}</span>
                        )}
                      </div>
                      <p className="mt-3 text-sm text-foreground-muted leading-relaxed flex-1">{item.description}</p>
                      
                      <div className="mt-4 pt-4 border-t border-border-subtle/50">
                        {item.variants.length > 0 ? (
                          <div className="space-y-2">
                            {item.variants.map(v => (
                              <div key={v.id} className="flex justify-between items-center bg-background border border-border-subtle rounded-xl px-3 py-2">
                                <div>
                                  <p className="text-sm font-medium">{v.name}</p>
                                  <p className="text-xs text-accent-lime font-mono">₹{(v.priceCents / 100).toFixed(0)}</p>
                                </div>
                                <div className="flex items-center gap-3">
                                  <button onClick={() => updateQty(item, v, -1)} className="w-7 h-7 rounded bg-border-subtle flex items-center justify-center font-bold">−</button>
                                  <span className="w-4 text-center text-sm font-mono">{getQty(item.id, v.id)}</span>
                                  <button onClick={() => updateQty(item, v, 1)} className="w-7 h-7 rounded bg-accent-lime text-background flex items-center justify-center font-bold">+</button>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="flex justify-between items-center">
                            <p className="text-sm text-foreground-muted font-mono">₹{(item.priceCents / 100).toFixed(0)}</p>
                            <div className="flex items-center gap-3">
                              <button onClick={() => updateQty(item, undefined, -1)} className="w-8 h-8 rounded border border-border-subtle flex items-center justify-center text-lg">−</button>
                              <span className="w-5 text-center text-sm font-mono">{getQty(item.id)}</span>
                              <button onClick={() => updateQty(item, undefined, 1)} className="w-8 h-8 rounded bg-accent-lime text-background flex items-center justify-center text-lg">+</button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </section>
          ))}

          {uncategorized.length > 0 && (
            <section className="px-4 md:px-14 pb-12 md:pb-16 max-w-6xl mx-auto">
              <div className="flex items-center gap-3 mb-6 md:mb-8">
                <h2 className="font-display text-3xl md:text-4xl">More<span className="text-accent-lime">.</span></h2>
                <div className="h-[1px] flex-1 bg-border-subtle" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                {uncategorized.map((item) => (
                  <motion.article 
                    key={item.id} 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="rounded-2xl border border-border-subtle bg-background-elevated overflow-hidden hover:border-accent-lime/50 transition-colors h-full flex flex-col"
                  >
                    {item.imageUrl && (
                      <div className="relative aspect-[16/10] w-full shrink-0">
                        <Image src={item.imageUrl} alt={item.name} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" quality={80} />
                      </div>
                    )}
                    <div className="p-5 md:p-6 flex-1 flex flex-col">
                      <div className="flex justify-between items-start gap-4">
                        <h3 className="text-lg font-semibold">{item.name}</h3>
                        {item.variants.length === 0 && (
                          <span className="text-accent-lime font-mono whitespace-nowrap">₹{(item.priceCents / 100).toFixed(0)}</span>
                        )}
                      </div>
                      <p className="mt-3 text-sm text-foreground-muted leading-relaxed flex-1">{item.description}</p>
                      
                      <div className="mt-4 pt-4 border-t border-border-subtle/50">
                        {item.variants.length > 0 ? (
                          <div className="space-y-2">
                            {item.variants.map(v => (
                              <div key={v.id} className="flex justify-between items-center bg-background border border-border-subtle rounded-xl px-3 py-2">
                                <div>
                                  <p className="text-sm font-medium">{v.name}</p>
                                  <p className="text-xs text-accent-lime font-mono">₹{(v.priceCents / 100).toFixed(0)}</p>
                                </div>
                                <div className="flex items-center gap-3">
                                  <button onClick={() => updateQty(item, v, -1)} className="w-7 h-7 rounded bg-border-subtle flex items-center justify-center font-bold">−</button>
                                  <span className="w-4 text-center text-sm font-mono">{getQty(item.id, v.id)}</span>
                                  <button onClick={() => updateQty(item, v, 1)} className="w-7 h-7 rounded bg-accent-lime text-background flex items-center justify-center font-bold">+</button>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="flex justify-between items-center">
                            <p className="text-sm text-foreground-muted font-mono">₹{(item.priceCents / 100).toFixed(0)}</p>
                            <div className="flex items-center gap-3">
                              <button onClick={() => updateQty(item, undefined, -1)} className="w-8 h-8 rounded border border-border-subtle flex items-center justify-center text-lg">−</button>
                              <span className="w-5 text-center text-sm font-mono">{getQty(item.id)}</span>
                              <button onClick={() => updateQty(item, undefined, 1)} className="w-8 h-8 rounded bg-accent-lime text-background flex items-center justify-center text-lg">+</button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </section>
          )}

          <section className="px-4 md:px-14 pb-32 max-w-3xl mx-auto mt-12">
            <OrderForm cart={cart} onUpdateQty={(id, vId, d) => {
              const item = initialItems.find(i => i.id === id)!;
              const variant = vId ? item.variants.find(v => v.id === vId) : undefined;
              updateQty(item, variant, d);
            }} onClear={() => setCart({})} />
          </section>
        </>
      )}
    </main>
  );
}