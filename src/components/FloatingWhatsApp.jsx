import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "../data/siteData";

export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 360);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          id="cta-whatsapp-floating"
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Hubungi Instalasi Listrik Malang via WhatsApp"
          initial={{ opacity: 0, scale: 0.75, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.75, y: 20 }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.94 }}
          className="fixed right-6 bottom-6 z-50 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#15803D] px-6 py-3.5 text-[15px] font-semibold text-white shadow-lg transition-colors duration-150 hover:bg-[#166534]"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          <span className="hidden sm:inline">Chat WhatsApp</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
