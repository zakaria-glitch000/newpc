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

import { useEffect, useRef, useState } from 'react';

const WHATSAPP_NUMBER = '212661973253';

/* ---------- Logo du footer (intégré ici : P orange, reste en blanc) ---------- */
const LOGO_ORANGE = '#F57C1F';
const LOGO_WHITE = '#FFFFFF';

function FooterLogo({ height = '2.4em' }: { height?: string }) {
  return (
    <svg
      viewBox="0 0 1609 213"
      style={{ height, width: 'auto' }}
      className="shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="PC MAROC"
    >
      {/* Monogramme PC */}
      <g transform="scale(0.4765)">
        {/* Barre orange supérieure gauche */}
        <path d="M85 2 H388 C330 18 280 55 243 116 H0 Z" fill={LOGO_ORANGE} />
        {/* Arc supérieur du C (blanc) */}
        <path
          d="M440 0 H818 L735 116 H500 C440 116 395 150 378 202 H238 C250 90 330 15 440 0 Z"
          fill={LOGO_WHITE}
        />
        {/* Corps du P (orange) */}
        <path
          d="M0 215 H385 C430 215 452 195 452 170 C452 160 450 153 447 147 C460 138 480 133 520 133 H588 C596 250 520 330 400 330 H137 V445 H0 Z"
          fill={LOGO_ORANGE}
        />
        {/* Arc inférieur du C (blanc) */}
        <path
          d="M283 348 C340 352 420 350 488 330 H818 L735 447 H400 C350 447 310 400 283 348 Z"
          fill={LOGO_WHITE}
        />
      </g>

      {/* Texte MAROC (blanc) */}
      <g fill={LOGO_WHITE} transform="translate(55, 0)">
        <path d="M377 209 L417 24 Q422 5 441 5 Q455 5 464 20 L511 116 L558 20 Q567 5 581 5 Q600 5 604 24 L644 209 H599 L577 84 L531 173 Q522 210 511 210 Q500 210 491 173 L443 84 L421 209 Z" />
        <path d="M650 209 L748 22 Q760 5 772 5 Q785 5 795 22 L889 209 H835 L812 170 H748 L766 108 H794 L768 66 L702 209 Z" />
        <path d="M906 5 H1035 C1080 5 1102 33 1102 70 C1102 100 1088 117 1067 127 L1120 209 H1057 L1015 162 H972 V97 H1045 Q1058 97 1058 76 Q1058 50 1038 50 H950 V209 H906 Z" />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M1215 5 H1263 C1330 5 1366 45 1366 107 C1366 169 1330 209 1263 209 H1215 C1148 209 1128 169 1128 107 C1128 45 1148 5 1215 5 Z M1215 50 C1186 50 1171 74 1171 107 C1171 140 1186 164 1215 164 H1263 C1292 164 1307 140 1307 107 C1307 74 1292 50 1263 50 Z"
        />
        <path d="M1554 5 V50 H1455 C1430 50 1411 70 1411 107 C1411 144 1430 164 1455 164 H1554 V209 H1444 C1394 209 1368 160 1368 107 C1368 54 1394 5 1444 5 Z" />
      </g>
    </svg>
  );
}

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
              <FooterLogo />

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