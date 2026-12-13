"use client";

import { useState } from "react";
import { useToast } from "@/components/ui/toast";

type Variant = { id: string; name: string; priceCents: number };
type Item = { id: string; name: string; priceCents: number; variants: Variant[] };

export type CartItem = { item: Item; variant?: Variant; quantity: number };

export default function OrderForm({ 
  cart, 
  onUpdateQty, 
  onClear 
}: { 
  cart: Record<string, { item: Item; variant?: Variant; quantity: number }>;
  onUpdateQty: (itemId: string, variantId: string | undefined, delta: number) => void;
  onClear: () => void;
}) {
  const toast = useToast();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const cartItems = Object.values(cart);
  const subtotal = cartItems.reduce((sum, c) => sum + (c.variant ? c.variant.priceCents : c.item.priceCents) * c.quantity, 0);
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (cartItems.length === 0) {
      toast.show("Please add at least one item.", "error");
      return;
    }

    setLoading(true);
    
    // Construct the WhatsApp message
    const gymPhone = "918950081878"; // Updated to your number
    let message = `Hi Fitness Jungle, I'd like to place an order:\n\n`;
    
    cartItems.forEach(c => {
      const size = c.variant ? ` (${c.variant.name})` : "";
      message += `• ${c.quantity}x ${c.item.name}${size}\n`;
    });
    
    message += `\nSubtotal: ₹${(subtotal / 100).toFixed(0)}`;
    message += `\nGST (5%): ₹${(tax / 100).toFixed(0)}`;
    message += `\n*Total: ₹${(total / 100).toFixed(0)}*\n\n`;
    message += `Name: ${name}\nPhone: ${phone}`;

    const encodedMsg = encodeURIComponent(message);
    const waUrl = `https://wa.me/${gymPhone}?text=${encodedMsg}`;

    // Open WhatsApp in a new tab
    window.open(waUrl, "_blank");
    
    toast.show("Order summary sent to WhatsApp!", "success");
    onClear();
    setName("");
    setPhone("");
    setLoading(false);
  }

  if (cartItems.length === 0) {
    return (
      <div className="rounded-3xl border border-border-subtle bg-background-elevated p-8 md:p-10 text-center">
        <h2 className="font-display text-2xl md:text-3xl mb-2">Your cart is empty</h2>
        <p className="text-sm text-foreground-muted">Add items from the menu above to get started.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-border-subtle bg-background-elevated p-5 md:p-8">
      <h2 className="font-display text-2xl md:text-3xl mb-6">Checkout</h2>

      <div className="space-y-3 mb-8">
        {cartItems.map(c => {
          const key = c.variant ? `${c.item.id}-${c.variant.id}` : c.item.id;
          const price = c.variant ? c.variant.priceCents : c.item.priceCents;
          return (
            <div key={key} className="flex justify-between items-center py-2 border-b border-border-subtle/50 last:border-0">
              <div>
                <p className="font-medium text-sm">{c.item.name} {c.variant && <span className="text-foreground-muted">({c.variant.name})</span>}</p>
                <p className="text-xs text-accent-lime font-mono mt-1">₹{((price * c.quantity) / 100).toFixed(0)}</p>
              </div>
              <div className="flex items-center gap-3 bg-background rounded-full border border-border-subtle px-1">
                <button type="button" onClick={() => onUpdateQty(c.item.id, c.variant?.id, -1)} className="w-8 h-8 flex items-center justify-center text-lg hover:text-accent-lime transition-colors">−</button>
                <span className="w-4 text-center font-mono text-sm">{c.quantity}</span>
                <button type="button" onClick={() => onUpdateQty(c.item.id, c.variant?.id, 1)} className="w-8 h-8 flex items-center justify-center text-lg hover:text-accent-lime transition-colors">+</button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="space-y-3 mb-6">
        <input required placeholder="Your name" value={name} onChange={e => setName(e.target.value)} className="w-full rounded-xl bg-background border border-border-subtle px-4 py-3 text-sm focus:outline-none focus:border-accent-lime" />
        <input required type="tel" placeholder="Phone number" value={phone} onChange={e => setPhone(e.target.value)} className="w-full rounded-xl bg-background border border-border-subtle px-4 py-3 text-sm focus:outline-none focus:border-accent-lime" />
      </div>

      <div className="space-y-1 text-sm text-foreground-muted mb-6 border-t border-border-subtle pt-6">
        <div className="flex justify-between"><span>Subtotal</span><span>₹{(subtotal / 100).toFixed(0)}</span></div>
        <div className="flex justify-between"><span>GST (5%)</span><span>₹{(tax / 100).toFixed(0)}</span></div>
        <div className="flex justify-between text-foreground text-base font-semibold pt-2 border-t border-border-subtle mt-2">
          <span>Total</span>
          <span className="text-accent-lime">₹{(total / 100).toFixed(0)}</span>
        </div>
      </div>

      <button disabled={loading} className="w-full rounded-full bg-[#25D366] text-white font-semibold py-4 hover:bg-[#1ebd5a] transition disabled:opacity-50 flex items-center justify-center gap-2">
        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>
        {loading ? "Opening WhatsApp…" : "Place Order on WhatsApp"}
      </button>
    </form>
  );
}