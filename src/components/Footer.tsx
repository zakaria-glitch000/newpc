import {
  Linkedin,
  Instagram,
  Facebook,
  MapPin,
  Phone,
  Mail,
} from 'lucide-react';

import { FaWhatsapp } from 'react-icons/fa';

import { Link, useLocation, useNavigate } from 'react-router-dom';

import {
  NAV_LINKS,
  SOLUTIONS,
  SERVICES,
  COMPANY,
} from '@/data/content';

import { Logo } from './ui/Logo';

import { useEffect, useRef, useState } from 'react';

const WHATSAPP_NUMBER = '212661973253';

const solutionLinks = SOLUTIONS.map((s) => ({
  label: s.title,
  href: '/#NosExpertises',
}));

const serviceLinks = SERVICES.map((s) => ({
  label: s.title,
  href: '/#services',
}));

const OFFICES = [
  {
    title: 'Service Client',
    name: null as string | null,
    address: null as string[] | null,
    phone: '0522 58 47 17',
    whatsapp: '0661 97 32 53',
    email: 'contact@pcmaroc.ma',
  },
];

type FooterLink = {
  label: string;
  href: string;
};

export function Footer() {
  const navigate = useNavigate();
  const location = useLocation();

  const [pendingHash, setPendingHash] = useState<string | null>(null);
  const timeoutRef = useRef<number | null>(null);

  // Navigation vers une section après le chargement de l'accueil
  useEffect(() => {
    if (!pendingHash || location.pathname !== '/') return;

    const hash = pendingHash;

    timeoutRef.current = window.setTimeout(() => {
      const element = document.getElementById(hash);

      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }

      setPendingHash(null);
      timeoutRef.current = null;
    }, 350);

    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, [location.pathname, location.hash, pendingHash]);

  const handleSectionClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith('/#')) return;

    event.preventDefault();

    const hash = decodeURIComponent(href.substring(2));

    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    if (location.pathname === '/') {
      const element = document.getElementById(hash);

      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });

        setPendingHash(null);
        return;
      }
    }

    setPendingHash(hash);
    navigate(`/#${encodeURIComponent(hash)}`);
  };

  const navigationLinks: FooterLink[] = NAV_LINKS.map((link) => ({
    label: link.label,
    href: link.href.startsWith('#')
      ? `/${link.href}`
      : link.href,
  }));

  return (
    <footer className="relative isolate overflow-hidden bg-slate-950 text-white">
      {/* Bande orange en haut */}
      <div
        className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-orange-600 via-orange-400 to-amber-400"
        aria-hidden="true"
      />

      {/* Effets d'arrière-plan */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 grid-bg-fine opacity-[0.07]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 -top-24 -z-10 h-96 w-96 rounded-full bg-orange-500/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 -left-24 -z-10 h-96 w-96 rounded-full bg-orange-600/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Main footer layout */}
        <div className="grid grid-cols-1 gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.3fr] lg:gap-8 lg:py-20">
          {/* Brand & Socials */}
          <div className="flex flex-col justify-between space-y-6">
            <div>
              {/* Le logo est bleu marine : on le pose sur une pastille blanche */}
              <div className="inline-flex rounded-xl bg-white px-4 py-2.5 shadow-lg shadow-black/30">
                <Logo />
              </div>

              <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/85">
                Solutions IT, logiciels et systèmes professionnels pour
                entreprises. Conception, déploiement et accompagnement de A à Z.
              </p>
            </div>

            {/* Social media */}
            <div className="flex gap-3">
              {[
                {
                  icon: Linkedin,
                  href: COMPANY.social.linkedin,
                  label: 'LinkedIn',
                },
                {
                  icon: Instagram,
                  href: COMPANY.social.instagram,
                  label: 'Instagram',
                },
                {
                  icon: Facebook,
                  href: COMPANY.social.facebook,
                  label: 'Facebook',
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition-all duration-300 hover:-translate-y-1 hover:border-orange-500 hover:bg-orange-500 hover:shadow-lg hover:shadow-orange-600/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
                >
                  <social.icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <FooterColumn
            title="Navigation"
            links={navigationLinks}
            onSectionClick={handleSectionClick}
          />

          {/* Solutions */}
          <FooterColumn
            title="Solutions"
            links={solutionLinks}
            onSectionClick={handleSectionClick}
          />

          {/* Services */}
          <FooterColumn
            title="Services"
            links={serviceLinks}
            onSectionClick={handleSectionClick}
          />

          {/* Contact */}
          <div className="space-y-8 sm:col-span-2 lg:col-span-1">
            <div>
              <FooterTitle>Nos coordonnées</FooterTitle>

              <div className="mt-4 space-y-3">
                {OFFICES.map((office) => (
                  <div
                    key={office.title}
                    className="rounded-2xl border border-white/10 border-t-orange-500/70 bg-white/5 p-4 transition-all duration-300 hover:border-orange-500/50 hover:bg-white/10"
                  >
                    <h5 className="text-sm font-bold text-white">
                      {office.title}
                    </h5>

                    {office.name && (
                      <p className="mt-0.5 text-xs font-semibold text-white/80">
                        {office.name}
                      </p>
                    )}

                    {office.address && (
                      <div className="mt-2.5 flex items-start gap-2.5 text-xs leading-relaxed text-white/85">
                        <MapPin
                          className="mt-0.5 h-4 w-4 shrink-0 text-orange-400"
                          aria-hidden="true"
                        />

                        <p>
                          {office.address.map((line, index) => (
                            <span key={line}>
                              {index > 0 && <br />}
                              {line}
                            </span>
                          ))}
                        </p>
                      </div>
                    )}

                    <div className="mt-3 space-y-2.5 border-t border-white/10 pt-3">
                      {office.phone && (
                        <a
                          href={`tel:${office.phone.replace(/\s/g, '')}`}
                          className="flex items-center gap-2.5 text-sm font-bold text-white transition-colors hover:text-orange-400"
                        >
                          <Phone
                            className="h-4 w-4 shrink-0 text-orange-400"
                            aria-hidden="true"
                          />
                          <span>{office.phone}</span>
                        </a>
                      )}

                      {office.whatsapp && (
                        <a
                          href={`https://wa.me/${office.whatsapp.replace(/\D/g, '').replace(/^0/, '212')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2.5 text-sm font-bold text-white transition-colors hover:text-orange-400"
                        >
                          <FaWhatsapp
                            className="h-4 w-4 shrink-0 text-orange-400"
                            aria-hidden="true"
                          />
                          <span>{office.whatsapp}</span>
                        </a>
                      )}

                      {office.email && (
                        <a
                          href={`mailto:${office.email}`}
                          className="flex items-center gap-2.5 break-all text-xs font-medium text-white/85 transition-colors hover:text-orange-400"
                        >
                          <Mail
                            className="h-3.5 w-3.5 shrink-0 text-orange-400"
                            aria-hidden="true"
                          />
                          <span>{office.email}</span>
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Newsletter + WhatsApp */}
            <div>
              <FooterTitle>Newsletter</FooterTitle>

              <p className="mt-3 text-xs leading-relaxed text-white/85">
                Recevez nos actualités et conseils technologiques.
              </p>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contacter notre service client sur WhatsApp"
                title="Contactez-nous sur WhatsApp"
                className="group mt-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#25D366] text-white shadow-md shadow-black/30 transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:bg-green-600 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                <FaWhatsapp
                  className="h-7 w-7 transition-transform duration-300 group-hover:rotate-[-8deg]"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 sm:flex-row">
          <p className="text-center text-xs text-white/75 sm:text-left">
            © 2026 {COMPANY.name}. Tous droits réservés.
          </p>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-medium text-white">
            <Link
              to="/mentions-legales"
              className="transition-colors duration-200 hover:text-orange-400"
            >
              Mentions légales
            </Link>

            <Link
              to="/confidentialite"
              className="transition-colors duration-200 hover:text-orange-400"
            >
              Confidentialité
            </Link>

            <Link
              to="/cgv"
              className="transition-colors duration-200 hover:text-orange-400"
            >
              CGV
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterTitle({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
      <span
        className="mb-3 block h-0.5 w-8 bg-orange-500"
        aria-hidden="true"
      />
      {children}
    </h4>
  );
}

const footerLinkClass =
  'inline-block text-[13px] font-medium text-white/85 transition-all duration-200 hover:translate-x-1 hover:text-orange-400 focus-visible:outline-none focus-visible:text-orange-400';

function FooterColumn({
  title,
  links,
  onSectionClick,
}: {
  title: string;
  links: FooterLink[];
  onSectionClick: (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => void;
}) {
  return (
    <div>
      <FooterTitle>{title}</FooterTitle>

      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            {link.href.startsWith('/#') ? (
              <a
                href={link.href}
                onClick={(event) => onSectionClick(event, link.href)}
                className={footerLinkClass}
              >
                {link.label}
              </a>
            ) : link.href.startsWith('/') ? (
              <Link to={link.href} className={footerLinkClass}>
                {link.label}
              </Link>
            ) : (
              <a href={link.href} className={footerLinkClass}>
                {link.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}