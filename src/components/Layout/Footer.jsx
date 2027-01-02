import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Building2, Eye, EyeOff, Mail, MapPin, Phone, ArrowRight } from 'lucide-react';
import { useSettings } from '../../lib/SettingsContext';
import { serviceCapabilities } from '../../lib/serviceCapabilities';
import BrandLogo from './BrandLogo';
import { BlurFade } from '../magicui/blur-fade';

const navigationLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Freight Services' },
  { href: '/whyus', label: 'Why Choose Us' },
  { href: '/Gallery', label: 'Fleet & Infrastructure' },
  { href: '/about', label: 'About Company' },
  { href: '/contact', label: 'Contact & Hubs' },
  { href: '/book', label: 'Book Transport' },
];

const serviceLinks = serviceCapabilities.map(({ slug, label }) => ({
  href: `/services/${slug}/`,
  label,
}));

const customerGuideLinks = [
  { href: '/guides/vehicle-selection/', label: 'Vehicle & Load Planning' },
  { href: '/guides/online-booking/', label: 'Online Booking Steps' },
  { href: '/guides/shipment-updates/', label: 'Shipment Updates & POD' },
];

function FleetGalleryPreviewLink({ href, label }) {
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const isPreviewOpen = isPinned || (!isDismissed && (isHovered || hasFocus));

  const togglePreview = () => {
    if (isPreviewOpen) {
      setIsPinned(false);
      setIsDismissed(true);
    } else {
      setIsPinned(true);
      setIsDismissed(false);
    }
  };

  return (
    <div
      className={`relative ${isPreviewOpen ? 'z-20' : ''}`}
      onMouseEnter={() => {
        setIsHovered(true);
        setIsDismissed(false);
      }}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => {
        setHasFocus(true);
        setIsDismissed(false);
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setHasFocus(false);
          setIsDismissed(false);
        }
      }}
    >
      <div className="flex min-h-11 items-center gap-2">
        <Link
          href={href}
          className="flex min-h-11 flex-1 items-center gap-2 rounded-sm text-slate-300 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
        >
          <ArrowRight className="h-3 w-3 shrink-0 text-slate-500" aria-hidden="true" />
          <span>{label}</span>
        </Link>
        <button
          type="button"
          onClick={togglePreview}
          aria-controls="footer-fleet-preview"
          aria-expanded={isPreviewOpen}
          aria-label={`${isPreviewOpen ? 'Hide' : 'Show'} fleet photo preview`}
          className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
        >
          {isPreviewOpen ? (
            <EyeOff className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Eye className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>
      <div
        id="footer-fleet-preview"
        aria-hidden={!isPreviewOpen}
        className={`absolute bottom-full left-0 z-30 mb-3 w-56 overflow-hidden rounded-xl border border-slate-700 bg-slate-900 p-2 shadow-xl transition-[opacity,transform,visibility] duration-200 ${
          isPreviewOpen
            ? 'pointer-events-auto visible translate-y-0 opacity-100'
            : 'pointer-events-none invisible translate-y-2 opacity-0'
        }`}
      >
        <div className="relative aspect-video overflow-hidden rounded-lg">
          <Image
            src="/gallery/Picture4.png"
            alt="Commercial transport vehicles staged at a depot"
            fill
            sizes="224px"
            className="object-cover"
          />
        </div>
        <p className="px-2 pb-1 pt-2 text-xs font-semibold text-slate-200">
          Fleet &amp; Infrastructure
        </p>
      </div>
    </div>
  );
}

export const Footer = () => {
  const settings = useSettings();

  const siteName = settings.siteName || 'Tanish Logistic';
  const logoUrl = settings.logoUrl || '/logo-animated.svg';
  const copyright = settings.copyright || `© ${new Date().getFullYear()} ${siteName}. All rights reserved.`;

  return (
    <footer className="relative isolate border-t border-slate-800 bg-slate-950 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_at_top,rgba(14,165,233,0.2),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300 to-transparent"
      />
      {/* Main Footer Links & Hubs */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <BlurFade inView offset={48} duration={0.82} blur="10px" className="grid gap-12 lg:grid-cols-[1.3fr_0.8fr_0.9fr_1.4fr]">
          {/* Brand Column */}
          <div className="relative isolate">
            <BrandLogo
              src={logoUrl}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 top-0 z-0 h-40 w-40 select-none opacity-[0.055] blur-[2px] sm:-right-2 sm:h-44 sm:w-44"
            />
            <div className="relative z-10">
              <Link href="/" className="inline-flex min-h-12 items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400">
                <BrandLogo
                  src={logoUrl}
                  alt={`${siteName} Logo`}
                  className="h-12 w-12 shrink-0 object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
                />
                <div>
                  <span className="text-2xl font-extrabold tracking-tight text-white">{siteName}</span>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">Enterprise Road Freight</span>
                </div>
              </Link>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
                Strategic B2B road transport for industrial manufacturers, distributors, and logistics partners across India. Driven by trust, backed by road discipline.
              </p>
              <div className="mt-6 flex flex-col gap-2.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                  Dispatch Operations: Open 24 Hours / 7 Days
                </div>
                <div className="text-xs text-slate-400">
                  GST Registered &bull; Carrier Compliant &bull; Transit Insured Options
                </div>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <nav aria-label="Company navigation">
            <p className="text-xs font-bold uppercase tracking-wider text-sky-400">Company</p>
            <ul className="mt-4 space-y-2 text-sm">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  {link.href === '/Gallery' ? (
                    <FleetGalleryPreviewLink href={link.href} label={link.label} />
                  ) : (
                    <Link
                      href={link.href}
                      className="flex min-h-11 items-center gap-2 rounded-sm text-slate-300 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                    >
                      <ArrowRight className="h-3 w-3 text-slate-500" aria-hidden="true" />
                      <span>{link.label}</span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Freight Services */}
          <nav aria-label="Freight capabilities and customer guides">
            <p className="text-xs font-bold uppercase tracking-wider text-sky-400">Capabilities</p>
            <ul className="mt-4 space-y-2 text-sm">
              {serviceLinks.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="flex min-h-11 items-center gap-2 rounded-sm text-slate-300 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    <ArrowRight className="h-3 w-3 text-slate-500" aria-hidden="true" />
                    <span>{service.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs font-bold uppercase tracking-wider text-sky-400">Customer Guides</p>
            <ul className="mt-3 space-y-2 text-sm">
              {customerGuideLinks.map((guide) => (
                <li key={guide.href}>
                  <Link
                    href={guide.href}
                    className="flex min-h-11 items-center gap-2 rounded-sm text-slate-300 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    <ArrowRight className="h-3 w-3 text-slate-500" aria-hidden="true" />
                    <span>{guide.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Operating Hubs & Direct Contacts */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-sky-400">Headquarters & Operating Hubs</p>
            <div className="mt-4 space-y-4 text-xs sm:text-sm text-slate-300">
              <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3.5">
                <div className="flex items-start gap-2.5">
                  <Building2 className="mt-0.5 h-4 w-4 text-sky-400 shrink-0" />
                  <div>
                    <p className="font-bold text-white text-xs uppercase tracking-wide">Registered Head Office (Punjab)</p>
                    <p className="mt-1 text-slate-400 text-xs leading-relaxed">
                      House No. 393, Sector 2, Block B, Adarsh Nagar, Nr. Mata Rani Mandir, Mandi Gobind Garh, FGS, Punjab
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3.5">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 text-emerald-400 shrink-0" />
                  <div>
                    <p className="font-bold text-white text-xs uppercase tracking-wide">Western Corridor Branch (Gujarat)</p>
                    <p className="mt-1 text-slate-400 text-xs leading-relaxed">
                      Shop No. 04, Udandeep Complex, B/h. Nityanand Complex, Opp. Essar Petrol Pump, Tarsali, Sussen Road, Vadodara - 390009
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 text-xs font-medium text-slate-300">
                <a
                  href="tel:+919924204744"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-sm transition hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                >
                  <Phone className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                  +91 9924204744
                </a>
                <a
                  href="mailto:tanishlogistic744@gmail.com"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-sm transition hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                >
                  <Mail className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                  tanishlogistic744@gmail.com
                </a>
              </div>
            </div>
          </div>
        </BlurFade>

        {/* Bottom Strip */}
        <BlurFade
          inView
          delay={0.16}
          offset={32}
          duration={0.68}
          blur="8px"
          className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-400 sm:flex-row"
        >
          <p>{copyright}</p>
          <nav aria-label="Footer utility navigation" className="flex min-w-0 flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:justify-end sm:gap-x-6">
            <Link href="/about" className="inline-flex min-h-11 items-center rounded-sm px-1 transition hover:text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">About Us</Link>
            <Link href="/services" className="inline-flex min-h-11 items-center rounded-sm px-1 transition hover:text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">Services</Link>
            <Link href="/contact" className="inline-flex min-h-11 items-center rounded-sm px-1 transition hover:text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">Dispatch Support</Link>
            <Link href="/privacy" className="inline-flex min-h-11 items-center rounded-sm px-1 transition hover:text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">Privacy Policy</Link>
            <Link href="/book" className="inline-flex min-h-11 items-center rounded-sm px-1 font-semibold text-sky-400 transition hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">Book Shipment</Link>
          </nav>
        </BlurFade>
      </div>
    </footer>
  );
};

export default Footer;
