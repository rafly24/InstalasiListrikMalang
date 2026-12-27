import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MessageCircle, MapPin, Wrench, ShieldCheck } from "lucide-react";
import { WORKFLOW_STEPS } from "../data/siteData";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STEP_ICONS = {
  MessageCircle,
  MapPin,
  Wrench,
  ShieldCheck,
};

export default function Workflow() {
  const sectionRef = useRef(null);
  const progressRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (progressRef.current) {
          gsap.fromTo(
            progressRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 72%",
                end: "bottom 65%",
                scrub: true,
              },
            }
          );
        }

        gsap.from(".workflow-step-reveal", {
          y: 24,
          opacity: 0,
          duration: 0.55,
          stagger: 0.1,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="cara-kerja"
      ref={sectionRef}
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-12 lg:py-20"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-6 lg:px-8">
        <div className="flex max-w-2xl flex-col gap-1">
          <h2 className="text-2xl font-bold text-[#0F172A] sm:text-4xl sm:leading-[44px]">
            Alur Kerja Sederhana
          </h2>
          <p className="text-base leading-[26px] text-[#475569]">
            Proses ringkas dari konsultasi WhatsApp hingga serah terima
            bergaransi 30 hari.
          </p>
        </div>

        {/* Scrubbed Horizontal Progress Track (Desktop) */}
        <div className="relative">
          <div
            className="pointer-events-none hidden h-1 w-full overflow-hidden rounded-full bg-[#E2E8F0] md:mb-6 md:block"
            aria-hidden="true"
          >
            <div
              ref={progressRef}
              className="h-full w-full origin-left bg-[#F59E0B]"
            />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
            {WORKFLOW_STEPS.map((item) => {
              const IconComponent = STEP_ICONS[item.icon];
              return (
                <div
                  key={item.step}
                  className="workflow-step-reveal flex flex-col gap-4 rounded-xl border border-[#E2E8F0] bg-white p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FEF3C7] text-[15px] font-bold tabular-nums text-[#78350F]">
                      {item.step}
                    </span>
                    <IconComponent
                      className={`h-5 w-5 ${item.iconColor}`}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="text-base leading-[26px] text-[#475569]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
