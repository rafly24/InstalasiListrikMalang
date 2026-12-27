import { useState, useEffect } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { NAV_LINKS, WHATSAPP_URL } from "../data/siteData";

export default function Navbar({ lenisRef }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (!target) return;

    if (lenisRef?.current) {
      lenisRef.current.scrollTo(target, { offset: -72 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      id="navbar"
      className={`sticky top-0 z-40 border-b border-[#E2E8F0] transition-[background-color,box-shadow] duration-200 ${
        isScrolled
          ? "bg-white/95 shadow-xs backdrop-blur-sm"
          : "bg-white/95 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Left */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            if (lenisRef?.current) {
              lenisRef.current.scrollTo(0);
            } else {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="flex items-center gap-2 rounded py-1"
        >
          <img
            src="/images/logo.jpeg"
            width={36}
            height={36}
            alt="Logo Instalasi Listrik Malang"
            className="h-9 w-9 shrink-0 rounded object-cover"
          />
          <div className="flex flex-col">
            <span className="text-base font-semibold leading-tight text-[#0F172A] sm:text-lg">
              Instalasi Listrik Malang
            </span>
            <span className="text-xs font-semibold tracking-wide text-[#475569]">
              Layanan Malang Raya
            </span>
          </div>
        </a>

        {/* Center/Right Links + Pill CTA */}
        <div className="flex items-center gap-8">
          <nav
            aria-label="Navigasi Utama"
            className="hidden items-center gap-6 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-medium text-[#475569] transition-colors duration-150 hover:text-[#0F172A]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              id="cta-whatsapp-navbar"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#15803D] px-5 py-2.5 text-[15px] font-semibold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#166534]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Konsultasi WhatsApp</span>
              <span className="sm:hidden">WhatsApp</span>
            </a>

            <button
              id="mobile-menu-btn"
              type="button"
              aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] transition-colors duration-150 hover:bg-[#E2E8F0] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            aria-label="Navigasi Seluler"
            className="flex flex-col gap-2 border-t border-[#E2E8F0] bg-white px-5 py-4 lg:hidden"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="flex min-h-[44px] items-center text-[15px] font-semibold text-[#1E293B] hover:text-[#0F172A]"
              >
                {link.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
