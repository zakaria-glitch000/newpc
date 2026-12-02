import {
  ArrowRight,
  Banknote,
  Calendar,
  ChartNoAxesCombined,
  CheckCircle2,
  ChevronRight,
  Clock,
  Coins,
  Headset,
  Phone,
  RefreshCw,
  Settings,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, MotionConfig } from 'framer-motion';

import cashmagImage from '@/assets/monnaye.jpeg';
import supportImage from '@/assets/supportt.jpeg';

/* =====================================================
   CONTACT
===================================================== */

const CONTACT_LINK = '/#contact';
const WHATSAPP_NUMBER = '212661973253';
const WHATSAPP_MESSAGE = 'Bonjour, je souhaite une démonstration du monnayeur CashMag.';
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

/* =====================================================
   DATA
===================================================== */

const BENEFITS = [
  {
    icon: ShieldCheck,
    title: 'Sécurité renforcée',
    text: 'Encaissement sans erreur et moins de risque de fraude.',
  },
  {
    icon: Clock,
    title: 'Gain de temps',
    text: 'Un encaissement plus rapide et un service client fluide.',
  },
  {
    icon: Sparkles,
    title: 'Hygiène optimale',
    text: 'Aucun contact direct avec l’argent.',
  },
  {
    icon: Coins,
    title: 'Gestion simplifiée',
    text: 'Comptage automatique et clôture de caisse sans écart.',
  },
];

const FEATURES = [
  { icon: Coins, label: 'Accepte pièces et billets' },
  { icon: RefreshCw, label: 'Rend la monnaie automatiquement' },
  { icon: ChartNoAxesCombined, label: 'Suivi et reporting des encaissements' },
  { icon: Settings, label: 'Intégration directe à votre solution d’encaissement' },
];

const SERVICES = [
  { icon: Wrench, label: 'Installation et configuration' },
  { icon: Calendar, label: 'Mise en service' },
  { icon: Headset, label: 'Assistance technique' },
  { icon: Settings, label: 'Suivi et maintenance' },
];

/* =====================================================
   ANIMATIONS
===================================================== */

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

/* =====================================================
   PAGE CASHMAG
===================================================== */

export default function CashMag() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="w-full overflow-hidden bg-white pt-24 font-sans text-slate-900">
        {/* HERO */}
        <section
          className="relative isolate flex min-h-[420px] items-center overflow-hidden bg-slate-950 md:min-h-[520px]"
          aria-labelledby="cashmag-hero-title"
        >
          <img
            src={cashmagImage}
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/90 via-slate-900/65 to-slate-950/15"
            aria-hidden="true"
          />

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="relative z-10 mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 md:px-12 md:py-24 lg:px-16"
          >
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-orange-300 md:text-xs">
              <Banknote className="h-3.5 w-3.5" aria-hidden="true" />
              Solutions d’encaissement
            </span>

            <h1
              id="cashmag-hero-title"
              className="mb-5 max-w-3xl text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl"
            >
              Le Monnayeur
              <br />
              <span className="text-orange-400">CashMag.</span>
            </h1>

            <p className="max-w-2xl text-sm leading-7 text-slate-100 sm:text-base">
              Automatisez vos encaissements en espèces et sécurisez votre
              activité. Une solution pour tous types de points de vente.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-orange-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-950/20 transition duration-200 hover:-translate-y-0.5 hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-300/50"
              >
                Demander une démo <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <Link
                to={CONTACT_LINK}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-bold text-white backdrop-blur transition duration-200 hover:-translate-y-0.5 hover:border-orange-400 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/30"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Nous contacter
              </Link>
            </div>

            <p className="mt-6 flex items-center gap-2 text-sm font-medium text-slate-200">
              <CheckCircle2 className="h-[18px] w-[18px] shrink-0 text-orange-400" aria-hidden="true" />
              Intégration directe à votre solution d’encaissement
            </p>
          </motion.div>
        </section>

        {/* AVANTAGES */}
        <section
          className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 md:px-12 md:py-24 lg:px-16"
          aria-labelledby="cashmag-benefits-title"
        >
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="mb-12 flex flex-col justify-between gap-4 border-b-2 border-slate-900 pb-6 md:flex-row md:items-end"
          >
            <div>
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-orange-700">
                Pourquoi CashMag ?
              </p>
              <h2
                id="cashmag-benefits-title"
                className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl"
              >
                Encaissez en espèces, <span className="text-orange-600">sans stress.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-slate-600">
              Un monnayeur automatique qui sécurise vos espèces, accélère le
              passage en caisse et supprime les écarts.
            </p>
          </motion.div>

          <motion.ol
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4"
          >
            {BENEFITS.map(({ icon: Icon, title, text }, index) => (
              <motion.li
                key={title}
                variants={fadeUp}
                transition={{ duration: 0.45 }}
                className="group relative bg-white p-6 transition duration-300 hover:bg-orange-500 sm:p-7"
              >
                <span className="absolute right-5 top-5 font-mono text-xs font-bold text-orange-700 transition group-hover:text-white">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="mb-4 flex h-12 w-12 items-center justify-center bg-slate-950 text-orange-400 transition group-hover:bg-white group-hover:text-orange-600">
                  <Icon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
                </div>
                <h3 className="text-base font-extrabold text-slate-950 transition group-hover:text-white">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 transition group-hover:text-orange-50">
                  {text}
                </p>
              </motion.li>
            ))}
          </motion.ol>
        </section>

        {/* FONCTIONNALITÉS */}
        <section className="border-t-4 border-orange-500 bg-slate-950 text-white">
          <div className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 md:px-12 md:py-16 lg:px-16">
            <p className="mb-8 font-mono text-xs uppercase tracking-[0.25em] text-orange-400">
              Fonctionnalités
            </p>

            <motion.ul
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/15"
            >
              {FEATURES.map(({ icon: Icon, label }) => (
                <motion.li
                  key={label}
                  variants={fadeUp}
                  className="flex flex-col items-center px-4 text-center"
                >
                  <span className="flex h-16 w-16 items-center justify-center border-2 border-orange-400 text-orange-400">
                    <Icon className="h-8 w-8" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <p className="mt-4 max-w-[14rem] text-sm font-bold leading-snug sm:text-base">
                    {label}
                  </p>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </section>

        {/* ACCOMPAGNEMENT */}
        <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 md:px-12 md:py-24 lg:px-16">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.55 }}
            className="grid overflow-hidden border border-slate-200 bg-white lg:grid-cols-[0.9fr_1.1fr]"
          >
            <div className="relative min-h-[300px] overflow-hidden bg-slate-950 lg:min-h-[440px]">
              <img
                src={supportImage}
                alt="Accompagnement technique CashMag"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-1.5 bg-orange-500" aria-hidden="true" />
            </div>

            <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-12">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-orange-700">
                Notre accompagnement
              </p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">
                Installation, formation et support
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-7 text-slate-600">
                Notre équipe technique vous accompagne à chaque étape pour une
                mise en service rapide et une utilisation en toute sérénité.
              </p>

              <ul className="mt-7 grid border-l border-t border-slate-200 sm:grid-cols-2">
                {SERVICES.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="flex items-center gap-3.5 border-b border-r border-slate-200 p-5"
                  >
                    <Icon className="h-6 w-6 shrink-0 stroke-[1.7] text-orange-600" aria-hidden="true" />
                    <span className="text-sm font-bold leading-snug text-slate-950">{label}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={CONTACT_LINK}
                className="group mt-8 inline-flex w-fit items-center gap-3 bg-slate-950 px-6 py-4 text-sm font-bold uppercase tracking-wide text-white transition-colors duration-300 hover:bg-orange-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-200"
              >
                Demander une démonstration
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.div>
        </section>

        {/* CTA FINAL */}
        <section className="bg-slate-950">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.55 }}
            className="mx-auto grid w-full max-w-7xl items-center gap-8 px-5 py-14 sm:px-8 md:px-12 md:py-20 lg:grid-cols-[1.5fr_1fr] lg:px-16"
          >
            <div>
              <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-orange-400">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Passez à l’action
              </p>
              <h2 className="mt-4 text-3xl font-black leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl">
                Prêt à automatiser vos <span className="text-orange-400">encaissements</span> ?
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                Contactez PC MAROC pour découvrir comment le monnayeur CashMag
                s’intègre à votre solution d’encaissement.
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:items-end">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-full items-center justify-center gap-3 bg-orange-500 px-6 py-4 text-sm font-bold uppercase tracking-wide text-white transition-colors duration-300 hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-200/60 sm:w-auto"
              >
                Demander une démo
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <Link
                to={CONTACT_LINK}
                className="inline-flex w-full items-center justify-center gap-3 border border-white/30 px-6 py-4 text-sm font-bold uppercase tracking-wide text-white transition-colors duration-300 hover:border-orange-400 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/30 sm:w-auto"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Nous contacter
              </Link>
            </div>
          </motion.div>
        </section>
      </main>
    </MotionConfig>
  );
}