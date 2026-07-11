/**
 * Central site configuration.
 * Contact/profile data shown here is FALLBACK ONLY for local/dev rendering.
 * In production, all of this is fetched from the CMS API (see /src/lib/api).
 */

export const siteConfig = {
  name: "Ahmed Hassan",
  title: "Ahmed Hassan — Social Media Manager & Creative Designer",
  description:
    "Ahmed Hassan is a Social Media Manager, Handler, and Creative Designer specializing in social post design, brand identity, and content strategy.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ahmedhassan.dev",
  ogImage: "/og-image.jpg",
  contact: {
    phone: "0300 9899393",
    phoneHref: "tel:+923009899393",
    email: "ahmedchaudhary1236@gmail.com",
    whatsappHref: "https://wa.me/923009899393",
  },
  social: {
    linkedin: "#",
    instagram: "#",
    facebook: "#",
    behance: "#",
    dribbble: "#",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Pricing", href: "/pricing" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
