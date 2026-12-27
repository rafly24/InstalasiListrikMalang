import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MessageCircle, ArrowUpRight, ShieldCheck } from "lucide-react";
import { WHATSAPP_URL } from "../data/siteData";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Hero({ lenisRef }) {
  const heroRef = useRef(null);
  const heroImgRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-stagger", {
          y: 22,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform",
        });

        if (heroImgRef.current) {
          gsap.to(heroImgRef.current, {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      });
    },
    { scope: heroRef }
  );

  const handleScrollToPortfolio = (e) => {
    e.preventDefault();
    const target = document.querySelector("#portofolio");
    if (!target) return;
    if (lenisRef?.current) {
      lenisRef.current.scrollTo(target, { offset: -72 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section ref={heroRef} className="bg-white pt-8 pb-12 lg:pt-12 lg:pb-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-6 lg:px-8">
        {/* Top Split Row: Left Display Headline, Right Summary + Pill CTAs */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="hero-stagger text-3xl font-extrabold leading-tight text-[#0F172A] sm:text-4xl lg:text-5xl lg:leading-[56px]">
              Jasa Pemborong &amp; Instalasi Listrik Malang Raya.
            </h1>
          </div>

          <div className="hero-stagger flex flex-col gap-4 lg:col-span-5">
            <p className="text-base leading-[26px] text-[#475569]">
              Berpengalaman ±10 tahun menangani instalasi bangunan baru,
              renovasi kelistrikan, hingga grounding. Rapi, aman, fleksibel
              borongan jasa atau penuh, dan bergaransi 30 hari.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Primary WhatsApp CTA */}
              <a
                id="cta-whatsapp-hero"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#15803D] px-6 py-3 text-[15px] font-semibold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#166534]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Hubungi via WhatsApp</span>
              </a>

              {/* Amber Pill CTA with Dark Circle Arrow */}
              <a
                href="#portofolio"
                onClick={handleScrollToPortfolio}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#F59E0B] py-2 pr-2 pl-6 text-[15px] font-semibold text-[#0F172A] transition-colors duration-150 hover:bg-[#FEF3C7]"
              >
                <span>Lihat Portofolio</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0F172A] text-white">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Full-Width Rounded Hero Photo with Floating Trust Overlays */}
        <div className="hero-stagger relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#0F172A]">
          <div ref={heroImgRef} className="h-[320px] w-full sm:h-[420px] lg:h-[480px]">
            <img
              src="/images/hero-panel.jpg"
              width={1280}
              height={720}
              fetchPriority="high"
              alt="Perakitan panel MCB dan instalasi kabel listrik rapi oleh Instalasi Listrik Malang"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Subtle Scrim for Overlay Legibility */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-[#0F172A]/20 to-transparent" />

          {/* Top-Right Floating Pill Tags */}
          <div className="absolute top-4 right-4 hidden flex-wrap justify-end gap-1.5 sm:flex">
            <span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#0F172A] shadow-sm">
              Eks Proyek Citraland &amp; Mall
            </span>
            <span className="rounded-full bg-[#F59E0B] px-3 py-1.5 text-xs font-semibold text-[#0F172A] shadow-sm">
              Garansi Kerja 30 Hari
            </span>
            <span className="rounded-full bg-[#15803D] px-3 py-1.5 text-xs font-semibold text-white shadow-sm">
              Area Malang Raya
            </span>
          </div>

          {/* Bottom-Left Frosted Dark Stat Card */}
          <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-4 rounded-xl border border-[#E2E8F0]/20 bg-[#0F172A]/90 p-4 text-white backdrop-blur-sm sm:right-auto sm:max-w-sm">
            <div>
              <div className="text-2xl font-bold tabular-nums text-white sm:text-[26px]">
                ±10 Tahun
              </div>
              <div className="text-sm font-medium text-[#E2E8F0]">
                Pengalaman Lapangan Teruji
              </div>
            </div>
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F59E0B] text-[#0F172A]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
