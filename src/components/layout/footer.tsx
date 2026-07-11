import Link from "next/link";
import { Instagram, Facebook, Linkedin, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

const socialLinks = [
  { label: "LinkedIn", href: siteConfig.social.linkedin, icon: Linkedin },
  { label: "Instagram", href: siteConfig.social.instagram, icon: Instagram },
  { label: "Facebook", href: siteConfig.social.facebook, icon: Facebook },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-soft)]">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <p className="font-[var(--font-display)] text-2xl font-bold">
              Ahmed<span className="text-[var(--color-accent)]">.</span>
            </p>
            <p className="mt-3 max-w-xs text-sm text-[var(--fg-muted)]">
              {siteConfig.description}
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
              Navigate
            </p>
            <ul className="mt-4 space-y-3">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[var(--fg)] transition-colors hover:text-[var(--color-accent)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
              Get in touch
            </p>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex items-center gap-2 text-sm text-[var(--fg)] transition-colors hover:text-[var(--color-accent)]"
                >
                  <Phone size={16} /> {siteConfig.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-2 text-sm text-[var(--fg)] transition-colors hover:text-[var(--color-accent)]"
                >
                  <Mail size={16} /> {siteConfig.contact.email}
                </a>
              </li>
            </ul>
            <div className="mt-5 flex gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] pt-8 text-xs text-[var(--fg-muted)] md:flex-row">
          <p>© {new Date().getFullYear()} Ahmed Hassan. All rights reserved.</p>
          <p>Designed &amp; built with intent.</p>
        </div>
      </div>
    </footer>
  );
}
