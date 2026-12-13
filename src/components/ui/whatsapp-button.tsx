"use client";

export default function WhatsAppButton() {
  const phone = "919876543210"; // Replace with actual number
  const message = encodeURIComponent("Hi Fitness Jungle! I'm interested in learning more about your gym and café.");
  
  return (
    <a
      href={`https://wa.me/${phone}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-10 right-5 z-50 bg-[#25D366] text-white p-3 rounded-full shadow-[0_0_15px_rgba(37,211,102,0.6)] hover:scale-110 hover:shadow-[0_0_25px_rgba(37,211,102,0.8)] transition-all duration-300 flex items-center justify-center group animate-pulse-glow"
      aria-label="Contact us on WhatsApp"
    >
      <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    </a>
  );
}