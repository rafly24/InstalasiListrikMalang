import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SERVICES, WHATSAPP_URL } from "../data/siteData";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Services() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".service-card-reveal", {
          y: 28,
          opacity: 0,
          duration: 0.55,
          stagger: 0.1,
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

  return (
    <section
      id="layanan"
      ref={sectionRef}
      className="border-b border-[#E2E8F0] bg-white py-12 lg:py-20"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex max-w-xl flex-col gap-1">
            <h2 className="text-2xl font-bold text-[#0F172A] sm:text-4xl sm:leading-[44px]">
              Solusi Kelistrikan Lengkap
            </h2>
            <p className="text-base leading-[26px] text-[#475569]">
              Melayani rumah tinggal, kos, ruko, kafe, hingga tenant komersial
              di seluruh Malang Raya.
            </p>
          </div>

          <a
            id="cta-whatsapp-services-top"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-full bg-[#F59E0B] py-2 pr-2 pl-6 text-[15px] font-semibold text-[#0F172A] transition-colors duration-150 hover:bg-[#FEF3C7] sm:self-auto"
          >
            <span>Tanya Semua Layanan</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0F172A] text-white">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </a>
        </div>

        {/* 3 Photo Cards with Bottom Dark Gradient Scrim & Top-Right Amber Arrow */}
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {SERVICES.map((service) => (
            <div key={service.id} className="service-card-reveal flex">
              <motion.a
                id={service.ctaId}
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="group relative flex min-h-[380px] w-full flex-col justify-end overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#0F172A] p-6 shadow-xs transition-shadow hover:shadow-lg"
              >
                <img
                  src={service.image}
                  width={640}
                  height={480}
                  loading="lazy"
                  alt={service.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/70 to-[#0F172A]/10" />

                <span
                  className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#F59E0B] text-[#0F172A] shadow-sm transition-transform duration-150 group-hover:scale-105"
                  aria-hidden="true"
                >
                  <ArrowUpRight className="h-5 w-5" />
                </span>

                <div className="relative z-10 flex flex-col gap-1.5">
                  <h3 className="text-xl font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="text-base leading-[26px] text-[#E2E8F0]">
                    {service.description}
                  </p>
                </div>
              </motion.a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
