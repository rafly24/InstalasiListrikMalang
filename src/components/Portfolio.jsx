import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import { X, MessageCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { PORTFOLIO_ITEMS, WHATSAPP_URL } from "../data/siteData";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Portfolio() {
  const sectionRef = useRef(null);
  const [selectedIndex, setSelectedIndex] = useState(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".portfolio-card-reveal", {
          y: 26,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev + 1) % PORTFOLIO_ITEMS.length);
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex(
          (prev) => (prev - 1 + PORTFOLIO_ITEMS.length) % PORTFOLIO_ITEMS.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex]);

  const activeItem =
    selectedIndex !== null ? PORTFOLIO_ITEMS[selectedIndex] : null;

  return (
    <section
      id="portofolio"
      ref={sectionRef}
      className="border-b border-[#E2E8F0] bg-white py-12 lg:py-20"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-6 lg:px-8">
        <div className="flex max-w-2xl flex-col gap-1">
          <h2 className="text-2xl font-bold text-[#0F172A] sm:text-4xl sm:leading-[44px]">
            Portofolio Dokumentasi Lapangan
          </h2>
          <p className="text-base leading-[26px] text-[#475569]">
            Ketuk foto untuk memperbesar detail kerapian kabel, perakitan box
            MCB, dan pemasangan pipa konduit.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_ITEMS.map((item, idx) => (
            <div key={item.id} className="portfolio-card-reveal">
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="group block w-full overflow-hidden rounded-xl border border-[#E2E8F0] bg-white text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-[#CBD5E1] hover:shadow-md"
              >
                <div className="aspect-[4/3] overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC]">
                  <img
                    src={item.src}
                    width={640}
                    height={480}
                    loading="lazy"
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="text-sm font-medium text-[#475569]">
                    {item.location}
                  </p>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Portfolio Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            aria-describedby="lightbox-location"
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/75 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl overflow-hidden rounded-xl border border-[#E2E8F0] bg-white text-[#1E293B] shadow-xl"
            >
              <header className="flex items-center justify-between gap-4 border-b border-[#E2E8F0] p-4">
                <div>
                  <h2
                    id="lightbox-title"
                    className="text-lg font-semibold text-[#0F172A]"
                  >
                    {activeItem.title}
                  </h2>
                  <p
                    id="lightbox-location"
                    className="text-sm font-medium text-[#475569]"
                  >
                    {activeItem.location}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Tutup pratinjau"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F8FAFC] text-[#0F172A] transition-colors hover:bg-[#E2E8F0]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </header>

              <div className="relative bg-[#F8FAFC] p-4">
                <img
                  src={activeItem.src}
                  width={800}
                  height={600}
                  alt={activeItem.title}
                  className="aspect-[4/3] w-full rounded border border-[#E2E8F0] object-cover"
                />

                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (prev) =>
                        (prev - 1 + PORTFOLIO_ITEMS.length) %
                        PORTFOLIO_ITEMS.length
                    )
                  }
                  aria-label="Foto sebelumnya"
                  className="absolute top-1/2 left-6 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#0F172A]/80 text-white transition-colors hover:bg-[#0F172A]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (prev) => (prev + 1) % PORTFOLIO_ITEMS.length
                    )
                  }
                  aria-label="Foto berikutnya"
                  className="absolute top-1/2 right-6 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#0F172A]/80 text-white transition-colors hover:bg-[#0F172A]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <footer className="flex items-center justify-end gap-2 border-t border-[#E2E8F0] p-4">
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  className="inline-flex min-h-[44px] items-center rounded border border-[#CBD5E1] px-4 py-2 text-[15px] font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
                >
                  Tutup
                </button>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded bg-[#15803D] px-4 py-2 text-[15px] font-semibold text-white hover:bg-[#166534]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Tanya Proyek Serupa</span>
                </a>
              </footer>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
