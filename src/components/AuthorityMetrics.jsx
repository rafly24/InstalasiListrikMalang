import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CheckCircle2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function AuthorityMetrics() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".authority-reveal", {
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
      ref={sectionRef}
      className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-12 lg:py-20"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="authority-reveal lg:col-span-6">
            <h2 className="text-2xl font-bold leading-snug text-[#0F172A] sm:text-4xl sm:leading-[44px]">
              Teknisi Berpengalaman.
              <br />
              Kerja Rapi &amp; Terukur.
            </h2>
          </div>
          <div className="authority-reveal lg:col-span-6">
            <p className="text-base leading-[26px] text-[#475569]">
              Berawal dari penanganan proyek residensial hingga standar ketat di
              kawasan perumahan elit seperti{" "}
              <strong className="text-[#0F172A]">Citraland</strong> dan{" "}
              <strong className="text-[#0F172A]">tenant dalam mall</strong>.
              Prinsip kami sederhana: jelaskan kondisi teknis secara jujur di
              awal, tata jalur kabel dan panel serapi mungkin, dan lindungi
              setiap pekerjaan dengan garansi 30 hari.
            </p>
          </div>
        </div>

        {/* Editorial Asymmetric Photo + Metric Grid */}
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
          <div className="authority-reveal md:col-span-4">
            <img
              src="/images/portfolio-mcb.jpg"
              width={640}
              height={480}
              loading="lazy"
              alt="Penataan jalur kabel panel MCB yang rapi"
              className="aspect-[4/3] w-full rounded-xl border border-[#E2E8F0] object-cover"
            />
          </div>

          <div className="authority-reveal flex flex-col gap-1 rounded-xl border border-[#E2E8F0] bg-white p-6 md:col-span-4">
            <span className="text-4xl font-extrabold tabular-nums text-[#0F172A] sm:text-5xl">
              100%
            </span>
            <span className="mt-1 text-lg font-semibold text-[#0F172A]">
              Transparan Material &amp; Jasa
            </span>
            <p className="mt-1 text-base leading-[26px] text-[#475569]">
              Bebas pilih Borongan Penuh atau Borongan Jasa Saja dengan edukasi
              kelayakan bahan di awal.
            </p>
          </div>

          <div className="authority-reveal flex flex-col gap-4 md:col-span-4">
            <div className="flex items-center justify-between gap-4 rounded-xl border border-[#E2E8F0] bg-white p-6">
              <div>
                <span className="block text-2xl font-bold tabular-nums text-[#0F172A] sm:text-3xl">
                  30 Hari
                </span>
                <span className="text-sm font-medium text-[#475569]">
                  Garansi Pengerjaan Penuh
                </span>
              </div>
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#DCFCE7] text-[#14532D]">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              </div>
            </div>

            <img
              src="/images/portfolio-tenant.jpg"
              width={640}
              height={320}
              loading="lazy"
              alt="Instalasi pencahayaan dan jalur listrik tenant komersial"
              className="h-36 w-full rounded-xl border border-[#E2E8F0] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
