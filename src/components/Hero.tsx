import { motion, type Variants } from 'framer-motion';
import {
  ArrowRight,
  Monitor,
  BarChart3,
  Headphones,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';
import heroImage from '@/assets/her.jpeg'; // Hna dir la photo dyal l-POS terminal (arrière-plan)

// Les 3 points clés dyal l-Hero (Style image)
const heroHighlights = [
  'Des solutions adaptées à tous les points de vente',
  'Des interfaces modernes et intuitives',
  'Un accompagnement de l’installation au support',
];

// Les 3 cartes dyal la deuxième section (Fond blanc)
const benefits = [
  {
    icon: Monitor,
    title: 'Simple et performant',
    description:
      'Des solutions intuitives pour encaisser rapidement et optimiser vos opérations quotidiennes.',
  },
  {
    icon: BarChart3,
    title: 'Gardez le contrôle',
    description:
      'Suivez vos ventes, analysez vos performances et pilotez votre activité avec précision.',
  },
  {
    icon: Headphones,
    title: 'Un partenaire à vos côtés',
    description:
      'Du conseil à l’installation, profitez d’un accompagnement, de formations et d’un support de proximité.',
  },
];

const container: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export function Hero() {
  return (
    <div className="w-full">
      {/* SECTION 1: HERO (STYLE IMAGE FULL BACKGROUND + OVERLAY CLAIR) */}
      <section
        id="home"
        className="relative flex min-h-[85vh] items-center overflow-hidden bg-slate-100 py-16 lg:py-24"
      >
        {/* BACKGROUND IMAGE */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Terminal POS en point de vente"
            className="h-full w-full object-cover object-center"
          />
          {/* OVERLAY DÉGRADÉ POUR ASSURER LA LISIBILITÉ À GAUCHE */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/65 via-white/30 to-white/25 sm:via-white/35 sm:to-transparent" />
        </div>

        {/* CONTENU PRINCIPAL */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="max-w-2xl"
          >
            {/* PILL BADGE EN HAUT */}
            <motion.div variants={item} className="mb-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 shadow-sm border border-slate-100">
                <span className="h-2 w-2 rounded-full bg-[#f96302]" />
                SOLUTION D'ENCAISSEMENT
              </span>
            </motion.div>

            {/* GRAND TITRE (NOIR + ORANGE VIF) */}
            <motion.h1
              variants={item}
              className="font-sans text-4xl font-extrabold leading-[1.1] tracking-tight text-[#111827] sm:text-5xl lg:text-6xl"
            >
              La solution d'encaissement{' '}
              <span className="block text-[#f96302] mt-1">
                pour tous les points de vente.
              </span>
            </motion.h1>

            {/* DESCRIPTION */}
            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-base font-medium leading-relaxed text-slate-700 sm:text-lg"
            >
              Encaissement, gestion, suivi des ventes et reporting : une solution
              complète, fiable et évolutive, adaptée à votre activité.
            </motion.p>

            {/* LES 3 POINTS AVEC ICÔNES CHECK */}
            <motion.div
              variants={item}
              className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2"
            >
              {heroHighlights.map((text, index) => (
                <div
                  key={index}
                  className={`flex items-start gap-2.5 ${
                    index === 2 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white shadow-sm">
                    <CheckCircle2 className="h-4 w-4 text-[#f96302]" />
                  </div>
                  <span className="text-sm font-medium text-slate-700">
                    {text}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* BOUTONS D'ACTION */}
            <motion.div
              variants={item}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#demo"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#f96302] px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#e05500] hover:shadow-lg active:scale-[0.98]"
              >
                Demander une démo
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#solutions"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-slate-800 shadow-sm border border-slate-200 transition-all hover:bg-slate-50 hover:shadow active:scale-[0.98]"
              >
                Nos solutions
                <ArrowRight className="h-4 w-4 text-slate-600" />
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* BOUTON WHATSAPP FLOTTANT EN BAS À DROITE (COMME SUR L'IMAGE) */}
        <a
          href="https://wa.me/212600000000"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contactez-nous sur WhatsApp"
          className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110"
        >
          <MessageCircle className="h-7 w-7 fill-current" />
        </a>
      </section>

      {/* SECTION 2: BIEN PLUS QU'UNE CAISSE ENREGISTREUSE (FOND BLANC) */}
      <section className="relative overflow-hidden bg-slate-50 py-16 lg:py-24 text-slate-900">
        {/* TRIANGLE DECORATION TOP-LEFT & BOTTOM-RIGHT */}
        <div
          className="absolute top-0 left-0 h-32 w-32 bg-[#f96302] pointer-events-none opacity-90"
          style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}
        />
        <div
          className="absolute bottom-0 right-0 h-32 w-32 bg-[#f96302] pointer-events-none opacity-90"
          style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
        />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          {/* HEADER */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="text-center"
          >
            {/* LITTLE ORANGE BAR */}
            <motion.div
              variants={item}
              className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-gradient-to-r from-[#ff8c00] to-[#f96302]"
            />

            {/* TITLE */}
            <motion.h2
              variants={item}
              className="text-3xl font-extrabold tracking-tight text-[#0c0d10] sm:text-4xl md:text-5xl"
            >
              Bien plus qu’une{' '}
              <span className="bg-gradient-to-r from-[#ff8c00] via-[#f96302] to-[#e05500] bg-clip-text text-transparent">
                caisse enregistreuse.
              </span>
            </motion.h2>

            {/* SUBTITLE */}
            <motion.p
              variants={item}
              className="mx-auto mt-4 max-w-3xl text-base font-medium leading-relaxed text-slate-600 sm:text-lg"
            >
              Simplifiez votre quotidien, maîtrisez votre gestion et développez
              votre activité grâce à des solutions d’encaissement performantes,
              adaptées à vos besoins.
            </motion.p>
          </motion.div>

          {/* 3 CARDS GRID */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-12 grid grid-cols-1 gap-8 sm:mt-16 md:grid-cols-3"
          >
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.title}
                  variants={item}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-100 bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div>
                    {/* ICON */}
                    <div className="mb-6 flex justify-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-orange-50 text-[#f96302]">
                        <Icon
                          className="h-10 w-10 text-[#f96302]"
                          strokeWidth={2}
                        />
                      </div>
                    </div>

                    {/* TITLE */}
                    <h3 className="text-center text-xl font-bold text-slate-900">
                      {benefit.title}
                    </h3>

                    {/* DESCRIPTION */}
                    <p className="mt-4 text-center text-sm leading-relaxed text-slate-600">
                      {benefit.description}
                    </p>
                  </div>

                  {/* ORANGE BOTTOM-RIGHT CORNER DECORATION */}
                  <div
                    className="absolute bottom-0 right-0 h-7 w-7 bg-gradient-to-br from-[#ff8c00] to-[#f96302]"
                    style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
                  />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </div>
  );
}