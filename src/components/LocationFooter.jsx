import { MessageCircle, MapPin, ExternalLink } from "lucide-react";
import {
  GOOGLE_MAPS_EMBED_URL,
  GOOGLE_MAPS_URL,
  WHATSAPP_URL,
} from "../data/siteData";

export default function LocationFooter() {
  return (
    <>
      {/* Section 8: Dark Navy Closing Banner */}
      <section id="lokasi" className="bg-white py-12 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-6 lg:px-8">
          <div className="relative grid grid-cols-1 items-center overflow-hidden rounded-2xl bg-gradient-to-r from-[#0F172A] via-[#1E3A8A] to-[#0F172A] text-white lg:grid-cols-12">
            <div className="relative h-64 lg:col-span-5 lg:h-full">
              <img
                src="/images/hero-panel.jpg"
                width={800}
                height={600}
                loading="lazy"
                alt="Konsultasi Instalasi Listrik Malang"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-transparent to-[#0F172A]/90 lg:block" />
            </div>

            <div className="flex flex-col gap-6 p-8 md:p-12 lg:col-span-7">
              <h2 className="text-2xl font-bold leading-snug text-white sm:text-4xl sm:leading-[44px]">
                Butuh Konsultasi Instalasi atau Perbaikan Listrik di Malang Raya?
              </h2>
              <p className="text-lg leading-[28px] text-[#E2E8F0]">
                Diskusikan langsung kebutuhan Anda sekarang, respon cepat untuk
                area Kota Malang, Kab. Malang, dan Kota Batu.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  id="cta-whatsapp-footer"
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#15803D] px-8 py-3.5 text-[15px] font-semibold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#166534]"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  <span>Konsultasi via WhatsApp</span>
                </a>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#E2E8F0]/30 bg-white/10 px-6 py-3.5 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-white/20"
                >
                  <MapPin className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                  <span>Pin Google Maps</span>
                </a>
              </div>
            </div>
          </div>

          {/* Embedded Google Maps Pin */}
          <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] shadow-xs">
            <iframe
              title="Lokasi Usaha Instalasi Listrik Malang"
              src={GOOGLE_MAPS_EMBED_URL}
              width="600"
              height="450"
              className="h-[320px] w-full border-0 sm:h-[380px]"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </section>

      {/* Dark Footer */}
      <footer className="border-t border-[#E2E8F0]/20 bg-[#0F172A] pt-8 pb-24 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12">
            <div className="flex flex-col gap-2 md:col-span-5">
              <div className="flex items-center gap-2">
                <img
                  src="/images/logo.jpeg"
                  width={36}
                  height={36}
                  alt="Logo Instalasi Listrik Malang"
                  className="h-9 w-9 shrink-0 rounded object-cover"
                />
                <span className="text-xl font-bold text-white">
                  Instalasi Listrik Malang
                </span>
              </div>
              <p className="max-w-sm text-base leading-[26px] text-[#E2E8F0]">
                Jasa pemborong &amp; instalasi listrik independen melayani
                seluruh Malang Raya (Kota Malang, Kabupaten Malang, dan Kota
                Batu).
              </p>
            </div>

            <div className="flex flex-col gap-1.5 md:col-span-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#F59E0B]">
                Navigasi
              </span>
              <a
                href="#layanan"
                className="text-sm font-medium text-[#E2E8F0] hover:text-white"
              >
                Layanan
              </a>
              <a
                href="#keunggulan"
                className="text-sm font-medium text-[#E2E8F0] hover:text-white"
              >
                Keunggulan
              </a>
              <a
                href="#portofolio"
                className="text-sm font-medium text-[#E2E8F0] hover:text-white"
              >
                Portofolio
              </a>
              <a
                href="#cara-kerja"
                className="text-sm font-medium text-[#E2E8F0] hover:text-white"
              >
                Cara Kerja
              </a>
            </div>

            <div className="flex flex-col gap-1.5 md:col-span-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#F59E0B]">
                Area Layanan &amp; Jam Kerja
              </span>
              <p className="text-sm font-medium text-[#E2E8F0]">
                Kota Malang • Kab. Malang • Kota Batu
              </p>
              <p className="text-sm font-medium text-[#E2E8F0]">
                Senin - Sabtu, 08.00 - 17.00 WIB
              </p>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-[#F59E0B] hover:underline"
              >
                <span>Buka Lokasi di Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 border-t border-[#E2E8F0]/20 pt-6 sm:flex-row">
            <p className="text-sm font-medium text-[#E2E8F0]">
              &copy; {new Date().getFullYear()} Instalasi Listrik Malang. Seluruh
              hak cipta dilindungi.
            </p>
            <p className="text-sm font-medium text-[#E2E8F0]">
              Garansi Pengerjaan 30 Hari
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
