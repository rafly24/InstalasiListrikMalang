// Ganti nomor WhatsApp di bawah ini dengan nomor asli Anda (format: 628xxxxxxxxxx)
export const WHATSAPP_NUMBER = "6282331784840";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const GOOGLE_MAPS_URL =
  "https://maps.google.com/?q=Instalasi+Listrik+Malang,-7.9666399,112.6008934";
export const GOOGLE_MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3951.312318598766!2d112.60089341003834!3d-7.966639892025293!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7883993ba1dc39%3A0x2c88e4223cb89d89!2sInstalasi%20Listrik%20Malang!5e0!3m2!1sid!2sid!4v1798353882567!5m2!1sid!2sid";

export const NAV_LINKS = [
  { label: "Keunggulan", href: "#keunggulan" },
  { label: "Layanan", href: "#layanan" },
  { label: "Portofolio", href: "#portofolio" },
  { label: "Cara Kerja", href: "#cara-kerja" },
  { label: "Lokasi", href: "#lokasi" },
];

export const SERVICES = [
  {
    id: "instalasi-baru",
    title: "Instalasi Bangunan Baru",
    description:
      "Pemasangan jalur kelistrikan dari nol untuk rumah, kos, ruko, kafe, hingga tenant komersial sesuai standar keamanan.",
    image: "/images/portfolio-plafon.jpg",
    ctaId: "cta-whatsapp-service-baru",
  },
  {
    id: "renovasi-perbaikan",
    title: "Renovasi & Perbaikan Listrik",
    description:
      "Peremajaan kabel lama, penataan ulang jalur & panel MCB, tambah titik lampu/stopkontak, dan atasi korsleting.",
    image: "/images/portfolio-mcb.jpg",
    ctaId: "cta-whatsapp-service-renovasi",
  },
  {
    id: "instalasi-grounding",
    title: "Instalasi Grounding",
    description:
      "Pemasangan sistem pentanahan untuk melindungi perangkat elektronik sensitif dan mencegah risiko sengatan arus bocor.",
    image: "/images/portfolio-grounding.jpg",
    ctaId: "cta-whatsapp-service-grounding",
  },
];

export const PILLARS = [
  {
    title: "Berpengalaman di Proyek Besar",
    description:
      "Terbiasa dengan standar kerja ketat di kawasan perumahan elit (Citraland) dan ruang komersial (tenant mall).",
    icon: "Building2",
    badgeClass: "bg-[#FEF3C7] text-[#78350F]",
    offsetClass: "lg:mr-12",
    dark: false,
  },
  {
    title: "Garansi Pengerjaan 30 Hari",
    description:
      "Komitmen tanggung jawab penuh pasca serah terima untuk memastikan kelistrikan aman digunakan.",
    icon: "ShieldCheck",
    badgeClass: "bg-[#DCFCE7] text-[#14532D]",
    offsetClass: "lg:ml-12",
    dark: false,
  },
  {
    title: "Konsultasi & Survei Malang Raya",
    description:
      "Siap berdiskusi dan meninjau langsung kebutuhan di Kota Malang, Kab. Malang, dan Kota Batu.",
    icon: "MapPin",
    badgeClass: "bg-[#FEF3C7] text-[#78350F]",
    offsetClass: "lg:mr-12",
    dark: false,
  },
  {
    title: "Transparansi Sistem Borongan",
    description:
      "Bebas pilih Borongan Penuh (Jasa + Material) atau Borongan Jasa Saja. Jika material disediakan sendiri, kami beri edukasi jujur di awal mengenai kelayakan & risiko teknisnya.",
    icon: "ClipboardCheck",
    badgeClass: "bg-[#F59E0B] text-[#0F172A]",
    offsetClass: "lg:ml-12",
    dark: true,
  },
];

export const PORTFOLIO_ITEMS = [
  {
    id: 1,
    src: "/images/portfolio-mcb.jpg",
    title: "Instalasi Panel MCB & Jalur Utama",
    location: "Perumahan Area Malang",
  },
  {
    id: 2,
    src: "/images/portfolio-plafon.jpg",
    title: "Penarikan & Kerapian Kabel Plafon",
    location: "Rumah Tinggal, Kota Malang",
  },
  {
    id: 3,
    src: "/images/portfolio-konduit.jpg",
    title: "Penanaman Pipa Konduit Dinding",
    location: "Ruko Komersial, Kab. Malang",
  },
  {
    id: 4,
    src: "/images/portfolio-grounding.jpg",
    title: "Instalasi Sistem Grounding",
    location: "Rumah Tinggal, Kota Batu",
  },
  {
    id: 5,
    src: "/images/portfolio-tenant.jpg",
    title: "Instalasi Pencahayaan & Stopkontak",
    location: "Kafe & Tenant Komersial, Malang",
  },
  {
    id: 6,
    src: "/images/hero-panel.jpg",
    title: "Peremajaan Kabel & Box MCB",
    location: "Renovasi Rumah, Kota Malang",
  },
];

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Hubungi via WhatsApp",
    description: "Ceritakan kebutuhan proyek atau kendala listrik Anda.",
    icon: "MessageCircle",
    iconColor: "text-[#15803D]",
  },
  {
    step: "02",
    title: "Konsultasi & Survei Lokasi",
    description:
      "Diskusi teknis, estimasi titik, dan skema borongan di Malang Raya.",
    icon: "MapPin",
    iconColor: "text-[#B45309]",
  },
  {
    step: "03",
    title: "Pengerjaan Profesional",
    description: "Eksekusi instalasi rapi sesuai kesepakatan jadwal.",
    icon: "Wrench",
    iconColor: "text-[#1E3A8A]",
  },
  {
    step: "04",
    title: "Serah Terima & Garansi 30 Hari",
    description: "Pengecekan fungsi menyeluruh dan perlindungan garansi kerja.",
    icon: "ShieldCheck",
    iconColor: "text-[#15803D]",
  },
];
