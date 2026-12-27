import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Building2, ShieldCheck, MapPin, ClipboardCheck } from "lucide-react";
import { PILLARS } from "../data/siteData";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PILLAR_ICONS = {
  Building2,
  ShieldCheck,
  MapPin,
  ClipboardCheck,
};

export default function WhyChooseUs() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".pillar-reveal", {
          y: 26,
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
      id="keunggulan"
      ref={sectionRef}
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-12 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Photo + Headline */}
          <div className="pillar-reveal flex flex-col gap-6 lg:col-span-5">
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-bold leading-snug text-[#0F172A] sm:text-4xl sm:leading-[44px]">
                Empat jaminan kerja di setiap proyek.
              </h2>
              <p className="text-base leading-[26px] text-[#475569]">
                Kami tidak asal murah, kami pastikan instalasi aman, rapi, dan
                transparan sejak diskusi pertama.
              </p>
            </div>

            <img
              src="/images/portfolio-konduit.jpg"
              width={640}
              height={480}
              loading="lazy"
              alt="Penanaman pipa konduit listrik yang rapi"
              className="aspect-[4/3] w-full rounded-xl border border-[#E2E8F0] object-cover"
            />
          </div>

          {/* Right Staggered 4 Pillars + Transparansi Borongan */}
          <div className="flex flex-col gap-4 lg:col-span-7">
            {PILLARS.map((pillar) => {
              const IconComponent = PILLAR_ICONS[pillar.icon];
              return (
                <div
                  key={pillar.title}
                  className={`pillar-reveal flex items-start gap-4 rounded-xl p-6 ${
                    pillar.dark
                      ? "bg-[#0F172A] text-white"
                      : "border border-[#E2E8F0] bg-white text-[#1E293B]"
                  } ${pillar.offsetClass}`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${pillar.badgeClass}`}
                  >
                    <IconComponent className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3
                      className={`text-lg font-semibold ${
                        pillar.dark ? "text-white" : "text-[#0F172A]"
                      }`}
                    >
                      {pillar.title}
                    </h3>
                    <p
                      className={`text-base leading-[26px] ${
                        pillar.dark ? "text-[#E2E8F0]" : "text-[#475569]"
                      }`}
                    >
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
