/**
 * Public conversion vocabulary. Keeping these actions small and stable makes
 * it clear that different labels are not different products or forms.
 */
export const conversionSystem = {
  consultation: {
    label: "Ceritakan proyek Anda",
    href: "/konsultasi-proyek",
  },
  whatsapp: {
    label: "Chat melalui WhatsApp",
  },
  assessment: {
    label: "Periksa kesiapan proyek",
    href: "/assessment",
  },
  process: {
    label: "Lihat cara kerja",
    href: "/cara-kerja",
  },
  proof: {
    label: "Lihat rekam jejak",
    href: "/portfolio",
  },
} as const;
