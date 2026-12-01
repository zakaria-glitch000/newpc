import React, { useState } from 'react';
import {
  Tv, ShieldCheck, Gauge, Layers, Maximize, Wrench, Utensils,
  LayoutGrid, Soup, Tag, Users, BarChart3, Printer, Share2,
  Settings, Store, Headphones, ChevronRight, ArrowRight,
  KeyRound, CreditCard, Fingerprint, Monitor, PanelTop,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import heroImage from '@/assets/bn.jpg';

import pcImage from '@/assets/pc.jpeg';
import caisseImage from '@/assets/00.png';
import caissePeripheriquesImage from '@/assets/tf15.jpeg';
import tca from '@/assets/supportt.jpeg';
import csiMiniDoubleImage from '@/assets/39.jpeg';

type FeatureProps = { icon: React.ReactNode; title: string; description: string; index: number };
type SupportItemProps = { icon: React.ReactNode; title: string; description: string };
type ProductImage = { src: string; alt: string; label: string };
type Spec = { icon: React.ReactNode; label: string };
type Extra = { icon: React.ReactNode; title: string; brand?: string; description: string };

type Product = {
  name: string;
  tagline: string;
  description: string;
  images: ProductImage[];
  specs: Spec[];
  extras?: Extra[];
};

const products: Product[] = [

  {
    name: 'CSI LAW 12',
    tagline: 'Compacte et efficace',
    description:
      'Une caisse tactile tout-en-un, parfaite pour les petits espaces et les activités à taille humaine.',
    images: [
      { src: pcImage, alt: 'Caisse enregistreuse CSI LAW 12', label: 'Caisse' },
      { src: csiMiniDoubleImage, alt: 'Caisse CSI LAW 12 avec double écran', label: 'Périphériques' },
    ],
    specs: [
      { icon: <Tv className="h-4 w-4" />, label: 'Écran tactile 12"' },
      { icon: <Maximize className="h-4 w-4" />, label: 'Design compact' },
      { icon: <ShieldCheck className="h-4 w-4" />, label: 'Robuste et fiable' },
      { icon: <Wrench className="h-4 w-4" />, label: 'Installation rapide' },
    ],
    extras: [
      { icon: <KeyRound className="h-4 w-4" />, title: 'Lecteur de clef Dallas', description: 'Identification rapide et sécurisée du personnel' },
      { icon: <Monitor className="h-4 w-4" />, title: 'Écran client / Afficheur', description: 'Double écran pour affichage des prix et offres' },
    ],
  },
  {
    name: 'CSI TF-15',
    tagline: 'La performance au quotidien',
    description:
      'Un terminal tactile fiable et robuste, idéal pour les restaurants, cafés, bars et commerces de proximité.',
    images: [
      { src: caisseImage, alt: 'Caisse enregistreuse CSI TF-15', label: 'Caisse' },
      {
        src: caissePeripheriquesImage,
        alt: 'Caisse CSI TF-15 avec écran client, afficheur et lecteurs',
        label: 'Périphériques',
      },
    ],
    specs: [
      { icon: <Tv className="h-4 w-4" />, label: 'Écran tactile 15"' },
      { icon: <ShieldCheck className="h-4 w-4" />, label: 'Robuste et fiable' },
      { icon: <Gauge className="h-4 w-4" />, label: 'Usage intensif' },
      { icon: <Layers className="h-4 w-4" />, label: 'Compatible périphériques' },
    ],
    extras: [
      { icon: <KeyRound className="h-4 w-4" />, title: 'Lecteur de clef Dallas', brand: 'Varipos 850', description: 'Identification rapide du personnel' },
      { icon: <CreditCard className="h-4 w-4" />, title: 'Lecteur de badge', description: 'Contrôle d’accès par carte RFID' },
      { icon: <Fingerprint className="h-4 w-4" />, title: 'Lecteur d’empreinte', brand: 'Varipos 850', description: 'Identification sécurisée du personnel' },
      { icon: <PanelTop className="h-4 w-4" />, title: 'Afficheur client', description: 'Affichage du montant' },
      { icon: <Monitor className="h-4 w-4" />, title: 'Écran client 10"', description: 'Publicité et affichage' },
      { icon: <Monitor className="h-4 w-4" />, title: 'Écran client 7"', description: 'Publicité et affichage' },
    ],
  },
];

const features = [
  { icon: <Utensils className="h-5 w-5" />, title: 'Gestion des ventes', description: 'Encaissement rapide et intuitif, en salle, au bar ou en magasin.' },
  { icon: <LayoutGrid className="h-5 w-5" />, title: 'Tables et plans de salle', description: 'Organisation simple du service et suivi en temps réel.' },
  { icon: <Soup className="h-5 w-5" />, title: 'Menus et formules', description: 'Gestion des menus, formules, options et suppléments.' },
  { icon: <Tag className="h-5 w-5" />, title: 'Promotions et offres', description: 'Création de promotions, remises et prix spéciaux.' },
  { icon: <Users className="h-5 w-5" />, title: 'Gestion des clients', description: 'Fidélisation et suivi de la clientèle.' },
  { icon: <BarChart3 className="h-5 w-5" />, title: 'Rapports et statistiques', description: "Suivi du chiffre d'affaires, annulations, retours, pertes et offres." },
  { icon: <Printer className="h-5 w-5" />, title: 'Impression et cuisine', description: 'Impression des tickets, commandes cuisine et bons de préparation.' },
  { icon: <Share2 className="h-5 w-5" />, title: 'Multi-postes et périphériques', description: 'Connexion des imprimantes, tiroirs-caisses, écrans cuisine KDS et PDA.' },
  { icon: <Settings className="h-5 w-5" />, title: 'Paramétrage simple', description: 'Interface claire et personnalisable selon votre activité.' },
  { icon: <Store className="h-5 w-5" />, title: 'Adaptée à plusieurs secteurs', description: 'Restauration, cafés, bars, commerces de proximité et retail.' },
];

/* 4 cartes de la section « Notre accompagnement » */
const accompagnementItems = [
  { icon: <Wrench className="h-6 w-6" />, title: 'Installation et paramétrage', text: 'Par nos techniciens' },
  { icon: <Users className="h-6 w-6" />, title: 'Formation des équipes', text: 'Utilisation simple et rapide' },
  { icon: <Headphones className="h-6 w-6" />, title: 'Assistance technique', text: 'À distance ou sur site' },
  { icon: <Settings className="h-6 w-6" />, title: 'Suivi et maintenance', text: 'Pour une utilisation en toute sérénité' },
];

const supportItems: SupportItemProps[] = [
  { icon: <ShieldCheck className="h-6 w-6" />, title: 'Une solution fiable', description: 'Conçue pour un usage professionnel et intensif.' },
  { icon: <Wrench className="h-6 w-6" />, title: 'Un matériel polyvalent', description: 'Compatible avec les équipements de votre installation.' },
  { icon: <Headphones className="h-6 w-6" />, title: 'Un accompagnement sur mesure', description: 'Notre équipe vous conseille et vous accompagne à chaque étape.' },
];

export default function OraliPage() {
  return (
    <div className="min-h-screen w-full overflow-hidden bg-white pt-24 font-sans text-slate-900">
      {/* HERO */}
      <section className="relative isolate flex min-h-[390px] items-center overflow-hidden bg-slate-950 md:min-h-[490px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/15 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/65 to-slate-950/15" aria-hidden="true" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 md:px-12 md:py-24 lg:px-16">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-orange-300 md:text-xs">
            <span className="h-2 w-2 rounded-full bg-orange-400" /> Caisses enregistreuses CSI
          </span>
          <h1 className="mb-5 max-w-3xl text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl">
            Deux modèles,<br />la même <span className="text-orange-400">performance.</span>
          </h1>
          <p className="max-w-2xl text-sm leading-7 text-slate-100 sm:text-base">
            Des terminaux tactiles fiables et modernes, avec toutes les fonctionnalités de notre solution d'encaissement CSI. Choisissez le format qui correspond le mieux à votre espace.
          </p>
          <Link to="/#contact" className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-orange-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-950/20 transition duration-200 hover:-translate-y-0.5 hover:bg-orange-600">
            Demander une démo <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white/10 to-transparent" />
      </section>

      <main>
        {/* PRODUITS */}
        <section id="modeles" className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 md:px-12 md:py-24 lg:px-16" aria-labelledby="products-title">
          <div className="mb-12 flex flex-col justify-between gap-4 border-b-2 border-slate-900 pb-6 md:flex-row md:items-end">
            <h2 id="products-title" className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
              Nos terminaux
            </h2>
            <p className="max-w-sm text-sm leading-6 text-slate-600">
              Deux formats pensés pour vous accompagner au quotidien, avec une solution d'encaissement complète et performante.
            </p>
          </div>

          <div className="space-y-16 md:space-y-24">
            {products.map((product, i) => (
              <ProductRow key={product.name} product={product} index={i} />
            ))}
          </div>
        </section>

        {/* FONCTIONNALITÉS */}
        <section className="bg-white">
          <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 md:px-12 md:py-24 lg:px-16">
            <div className="grid items-start gap-8 lg:grid-cols-[0.8fr_1.6fr] lg:gap-10">
              {/* Panneau noir */}
              <div className="relative overflow-hidden bg-slate-950 p-8 text-white sm:p-10 lg:sticky lg:top-28">
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-orange-500/30 blur-3xl" aria-hidden="true" />
                <div className="absolute left-0 top-0 h-1.5 w-full bg-orange-500" aria-hidden="true" />
                <p className="relative text-xs font-extrabold uppercase tracking-[0.25em] text-orange-400">
                  Fonctionnalités
                </p>
                <h2 className="relative mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl">
                  Une solution complète, <span className="text-orange-400">identique sur les deux modèles</span>
                </h2>
                <p className="relative mt-4 text-sm leading-7 text-slate-300">
                  Quel que soit le modèle choisi, vous bénéficiez des mêmes fonctionnalités avancées pour gérer votre activité.
                </p>
                <p className="relative mt-8 font-mono text-6xl font-black text-orange-500">10</p>
                <p className="relative text-xs font-bold uppercase tracking-[0.2em] text-slate-400">fonctionnalités incluses</p>
                <Link
                  to="/#contact"
                  className="group relative mt-8 inline-flex items-center gap-3 bg-orange-500 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-orange-600"
                >
                  Demander une démo
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </Link>
              </div>

              {/* Grille blanche */}
              <ol className="grid grid-cols-1 gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2">
                {features.map((f, i) => (
                  <Feature key={f.title} {...f} index={i + 1} />
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ACCOMPAGNEMENT */}
        <AccompagnementSection />

        {/* À VOS CÔTÉS */}
        <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 md:px-12 md:py-24 lg:px-16">
          <div className="mb-10 text-center">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-orange-700">À vos côtés</p>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Bien plus qu'un terminal de caisse</h2>
          </div>
          <div className="grid grid-cols-1 divide-y divide-slate-300 border-y border-slate-300 md:grid-cols-3 md:divide-x md:divide-y-0">
            {supportItems.map((item) => (
              <SupportItem key={item.title} {...item} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

/* =====================================================
   LIGNE PRODUIT (alternée gauche / droite)
===================================================== */

function ProductRow({ product, index }: { product: Product; index: number }) {
  const [active, setActive] = useState(0);
  const current = product.images[active];
  const reversed = index % 2 === 1;

  return (
    <article className="grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
      {/* Visuel */}
      <div className={reversed ? 'lg:order-2' : ''}>
        <div className="relative bg-white p-4 ring-1 ring-slate-300">
          <span className="absolute left-0 top-0 bg-slate-900 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-orange-300">
            Modèle 0{index + 1}
          </span>
          <div className="flex h-72 items-center justify-center bg-gradient-to-br from-slate-50 to-orange-50/60 p-8 md:h-96">
            <img
              key={current.src}
              src={current.src}
              alt={current.alt}
              loading="lazy"
              className="h-full max-h-full w-full max-w-full object-contain"
            />
          </div>
        </div>

        {product.images.length > 1 && (
          <div className="mt-3 grid grid-cols-2 gap-3">
            {product.images.map((img, i) => (
              <button
                key={img.label}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Voir : ${img.label}`}
                aria-pressed={i === active}
                className={`flex items-center gap-3 border-b-4 bg-white p-2 text-left text-xs font-bold uppercase tracking-wider transition ${
                  i === active
                    ? 'border-orange-500 text-slate-900'
                    : 'border-transparent text-slate-400 hover:border-slate-300 hover:text-slate-700'
                }`}
              >
                <img src={img.src} alt="" aria-hidden="true" className="h-10 w-14 bg-slate-50 object-contain" />
                {img.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Texte */}
      <div className={reversed ? 'lg:order-1' : ''}>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-orange-700">{product.tagline}</p>
        <h3 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">{product.name}</h3>
        <p className="mt-4 max-w-lg text-sm leading-7 text-slate-600">{product.description}</p>

        <ul className="mt-6 grid grid-cols-1 border-t border-slate-300 sm:grid-cols-2">
          {product.specs.map((spec) => (
            <li key={spec.label} className="flex items-center gap-3 border-b border-slate-300 py-3 text-sm font-semibold">
              <span className="flex h-8 w-8 items-center justify-center bg-slate-900 text-orange-300">{spec.icon}</span>
              {spec.label}
            </li>
          ))}
        </ul>

        {product.extras && (
          <div className="mt-8">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-slate-500">Périphériques compatibles</p>
            <ul className="divide-y divide-slate-200 border border-slate-300 bg-white">
              {product.extras.map((extra) => (
                <li key={extra.title} className="flex items-center gap-4 px-4 py-3 transition hover:bg-orange-50">
                  <span className="text-orange-700">{extra.icon}</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold leading-5">
                      {extra.title}
                      {extra.brand && (
                        <span className="ml-2 bg-orange-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-orange-800">
                          {extra.brand}
                        </span>
                      )}
                    </p>
                    <p className="text-xs leading-5 text-slate-500">{extra.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
}

function Feature({ icon, title, description, index }: FeatureProps) {
  return (
    <li className="group relative bg-white p-6 transition duration-300 hover:bg-orange-500 sm:p-7">
      <span className="absolute right-5 top-5 font-mono text-xs font-bold text-orange-500 transition group-hover:text-white/80">
        {String(index).padStart(2, '0')}
      </span>
      <div className="mb-4 flex h-11 w-11 items-center justify-center bg-slate-950 text-orange-400 transition group-hover:bg-white group-hover:text-orange-600">
        {icon}
      </div>
      <h3 className="text-base font-extrabold text-slate-950 transition group-hover:text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600 transition group-hover:text-orange-50">{description}</p>
    </li>
  );
}

function SupportItem({ icon, title, description }: SupportItemProps) {
  return (
    <article className="px-6 py-10 text-center transition hover:bg-white">
      <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center bg-slate-900 text-orange-300">{icon}</div>
      <h3 className="text-base font-bold">{title}</h3>
      <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-500">{description}</p>
    </article>
  );
}

/* =====================================================
   NOTRE ACCOMPAGNEMENT (image + formes + 4 cartes)
===================================================== */

const ACC_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
.acc-section, .acc-section * { font-family: 'Inter', ui-sans-serif, system-ui, sans-serif; }
`;

function AccompagnementSection() {
  return (
    <section className="acc-section bg-white py-12 sm:py-16">
      <style>{ACC_CSS}</style>

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 md:px-12 lg:px-16">
        <div className="grid overflow-hidden border border-slate-200 bg-white lg:grid-cols-[1.05fr_1fr]">
          {/* IMAGE + FORMES */}
          <div className="relative min-h-[300px] overflow-hidden bg-slate-100 sm:min-h-[380px] lg:min-h-[470px]">
            {/* forme orange (derrière) */}
            <div className="absolute inset-y-0 right-0 hidden w-[22%] bg-[#ea6a0a] lg:block" />

            {/* image */}
            <img
              src={tca}
              alt="Notre accompagnement"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover lg:[clip-path:polygon(0_0,93%_0,100%_100%,0_100%)]"
            />

            {/* triangle bleu en bas à gauche */}
            <div className="absolute bottom-0 left-0 h-[42%] w-[16%] bg-[#3b4f9a] [clip-path:polygon(0_0,100%_100%,0_100%)]" />

            {/* barre orange en bas */}
            <div className="absolute inset-x-0 bottom-0 h-1.5 bg-orange-500" />
          </div>

          {/* CONTENU */}
          <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">
              Notre accompagnement
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#0b1220] sm:text-4xl">
              Installation, formation et support
            </h2>

            <p className="mt-4 max-w-md text-[15px] leading-7 text-slate-500">
              Notre équipe technique vous accompagne à chaque étape pour une
              mise en service rapide et une utilisation en toute sérénité.
            </p>

            {/* 4 cartes */}
            <div className="mt-7 grid border-l border-t border-slate-200 sm:grid-cols-2">
              {accompagnementItems.map(({ icon, title, text }) => (
                <div
                  key={title}
                  className="flex items-start gap-3.5 border-b border-r border-slate-200 p-5"
                >
                  <span className="mt-0.5 shrink-0 text-orange-600 [&>svg]:h-6 [&>svg]:w-6 [&>svg]:stroke-[1.7]">
                    {icon}
                  </span>
                  <div>
                    <p className="text-sm font-bold leading-snug text-[#0b1220]">{title}</p>
                    <p className="mt-1 text-[13px] leading-snug text-slate-500">{text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* bouton noir */}
            <Link
              to="/#contact"
              className="group mt-8 inline-flex w-fit items-center gap-3 bg-[#0b1220] px-6 py-4 text-sm font-bold uppercase tracking-wide text-white transition-colors duration-300 hover:bg-orange-500 focus:outline-none focus:ring-4 focus:ring-orange-200"
            >
              Demander une démonstration
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}