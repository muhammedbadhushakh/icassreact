import Link from "next/link";
import { socials } from "@/lib/socials";

const information = [
  ["About Us", "/about"],
  ["Academics", "/academics"],
  ["Departments", "/departments"],
  ["IQAC", "/iqac"],
  ["Campus Life", "/campus-life"],
  ["Admissions", "/contact"],
] as const;

const quickLinks = [
  ["Students", "/students"],
  ["Resources", "/resources"],
  ["Innovation", "/innovation"],
  ["Headlines", "/headlines"],
  ["Alumni", "/alumni"],
  ["Careers", "/careers"],
] as const;

export default function Footer() {
  return (
    <footer className="bg-[#1e3a5f] text-stone-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-white rounded-lg px-3 py-2 inline-flex items-center gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/images/ilahia-full-logo.png" alt="Ilahia College of Arts and Science" className="h-10 w-auto object-contain" />
              </div>
            </div>
            <p className="text-sm text-white/70 leading-relaxed max-w-xs">
              A premier destination for quality education in Kerala, shaping the future of young minds through holistic development.
            </p>
            <div className="flex gap-3 mt-6">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d={s.d} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#5C7A00] mb-6">Information</h4>
            <nav className="flex flex-col gap-3 text-sm text-white/70">
              {information.map(([label, href]) => (
                <Link key={label} href={href} className="hover:text-white transition-colors">
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#5C7A00] mb-6">Quick Links</h4>
            <nav className="flex flex-col gap-3 text-sm text-white/70">
              {quickLinks.map(([label, href]) => (
                <Link key={label} href={href} className="hover:text-white transition-colors">
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#5C7A00] mb-6">Contact</h4>
            <div className="text-sm text-white/70 space-y-4">
              <p>
                Ilahia College of Arts &amp; Science
                <br />
                Muvattupuzha, Ernakulam
                <br />
                Kerala, India
              </p>
              <p>
                <a href="mailto:ilahiaartscollege@gmail.com" className="hover:text-white transition-colors">ilahiaartscollege@gmail.com</a>
                <br />
                <a href="tel:04852811607" className="hover:text-white transition-colors">0485-2811607</a>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between gap-4 text-[11px] text-white/40 uppercase tracking-widest">
          <p>© 2026 Ilahia College of Arts &amp; Science. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
