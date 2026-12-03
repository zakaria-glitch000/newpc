import React from 'react';
import type { LucideIcon } from 'lucide-react';
import heroImage from '@/assets/ggmmss.jpeg'; 
import {
  BarChart3, Clock, Settings, ShieldCheck, Package, ShoppingCart, ChefHat, Users,
  TrendingUp, Building2, CalendarDays, Cloud, Laptop, Tablet, Smartphone, Utensils,
  MessageCircle,
} from 'lucide-react';

/* ---------- Constantes ---------- */
const WHATSAPP_URL = 'https://wa.me/212661973253';
const ICON_BG =
  'bg-gradient-to-br from-[#ff8a1f] to-[#f26522] text-white shadow-md shadow-orange-500/30';
/* Orange lisible sur fond clair (contraste AA) */
const ORANGE_TEXT = 'text-[#c24e08]';

/* ---------- Petits composants ---------- */

type FeatureCardProps = {
  icon: LucideIcon;
  title: string;
  bullets: string[];
  children: React.ReactNode;
};

const FeatureCard = ({ icon: Icon, title, bullets, children }: FeatureCardProps) => (
  <article className="flex h-full flex-col rounded-2xl border border-slate-200 border-t-[3px] border-t-[#f26522] bg-white p-5 shadow-lg shadow-black/5 transition hover:-translate-y-0.5 hover:border-[#f26522] hover:shadow-orange-500/20">
    <div className="mb-4 flex items-center gap-3">
      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${ICON_BG}`}>
        <Icon size={18} aria-hidden="true" />
      </div>
      <h3 className="text-sm font-bold text-[#0b1220]">{title}</h3>
    </div>
    <ul className="mb-4 list-disc space-y-1.5 pl-4 text-xs text-slate-600 marker:text-[#f26522]">
      {bullets.map((b) => (
        <li key={b}>{b}</li>
      ))}
    </ul>
    <div className="mt-auto">{children}</div>
  </article>
);

type MiniTableProps = { heads: string[]; rows: React.ReactNode[][] };

const MiniTable = ({ heads, rows }: MiniTableProps) => (
  <div className="overflow-x-auto rounded-lg border border-orange-100 bg-orange-50 p-2 text-[11px] text-slate-700">
    <table className="w-full">
      <thead>
        <tr className="border-b border-orange-100 text-slate-600">
          {heads.map((h, i) => (
            <th key={h} className={`pb-1 font-medium ${i === 0 ? 'text-left' : 'text-center'}`}>
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-orange-100">
        {rows.map((r, i) => (
          <tr key={i}>
            {r.map((c, j) => (
              <td key={j} className={`py-1 ${j === 0 ? '' : 'text-center'}`}>
                {c}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const Amount = ({ children }: { children: React.ReactNode }) => (
  <span className={`font-semibold ${ORANGE_TEXT}`}>{children}</span>
);
const Tag = ({ color, children }: { color: string; children: React.ReactNode }) => (
  <span className={`font-medium ${color}`}>{children}</span>
);

const TOP_BENEFITS: [LucideIcon, string, string][] = [
  [BarChart3, 'Centralisez', 'toutes vos données'],
  [Clock, 'Gagnez', 'du temps'],
  [Settings, 'Maîtrisez', 'vos coûts'],
  [ShieldCheck, 'Une gestion', 'sécurisée'],
];

const DEVICES: [LucideIcon, string][] = [
  [Laptop, 'Ordinateur'],
  [Tablet, 'Tablette'],
  [Smartphone, 'Mobile'],
];

/* ---------- Page ---------- */

const GmsCsiPage = () => {
  return (
    <div className="min-h-screen w-full bg-white font-sans text-slate-800 selection:bg-[#f26522] selection:text-white">
      {/* ========== HERO (même structure que les autres pages) ========== */}
      <header className="relative isolate overflow-hidden bg-[#0b1220] pt-24">
        {/* Fond flou (même image) */}
        <img
          src={heroImage}
          alt=""
          aria-hidden="true"
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full scale-[1.15] object-cover opacity-55 blur-[28px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(2,6,23,.92)_0%,rgba(15,23,42,.7)_50%,rgba(2,6,23,.35)_100%)]"
        />

        <div className="mx-auto grid min-h-[390px] w-full max-w-7xl items-center gap-10 px-6 py-20 md:min-h-[490px] lg:grid-cols-2 lg:px-12">
          <div>
            <span className="inline-flex items-center rounded-full border border-orange-400/60 bg-orange-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange-300">
              Gestion centralisée
            </span>

            <h1 className="mt-5 text-4xl font-black leading-tight tracking-tight text-white md:text-5xl xl:text-6xl">
              GMS <span className="text-orange-400">Back-Office</span>
            </h1>

            <p className="mt-5 max-w-xl text-base text-white/85 md:text-lg">
              Une solution complète, connectée à vos caisses CSI. De l'encaissement à la gestion
              de votre activité, tout est centralisé pour un pilotage simple et performant.
            </p>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-orange-500 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-600/30 transition hover:-translate-y-0.5 hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Demander une démo
            </a>
          </div>

          <figure className="m-0">
            <img
              src={heroImage}
              alt="GMS Back-Office : tableau de bord de gestion connecté aux caisses CSI"
              decoding="async"
              className="mx-auto max-h-[380px] w-full rounded-xl border-b-[5px] border-[#f26522] object-contain shadow-2xl shadow-black/50"
            />
          </figure>
        </div>
      </header>

      {/* ========== BANDE AVANTAGES (noir) ========== */}
      <section aria-label="Avantages" className="border-y-4 border-[#f26522] bg-[#0b1220]">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-6 py-5 lg:grid-cols-4 lg:px-12">
          {TOP_BENEFITS.map(([I, t, s]) => (
            <li
              key={t}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-3"
            >
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${ICON_BG}`}>
                <I size={18} aria-hidden="true" />
              </span>
              <span className="text-sm font-bold leading-tight text-white">
                {t}
                <br />
                <span className="text-xs font-normal text-white/70">{s}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* ========== LIEN CLOUD ========== */}
      <div className="flex justify-center bg-[#f4f5f7] px-6 pt-10">
        <p className="flex items-center gap-2.5 rounded-full bg-[#c24e08] px-6 py-2.5 text-center text-xs font-semibold text-white shadow-lg shadow-orange-600/25 md:text-sm">
          <Cloud className="h-5 w-5 shrink-0 text-orange-100" aria-hidden="true" />
          Toutes les informations de vos caisses remontent automatiquement dans GMS-Back Office
        </p>
      </div>

      {/* ========== FONCTIONNALITÉS ========== */}
      <section className="bg-[#f4f5f7] py-16">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
          <div className="mb-12 text-center">
            <p className={`text-xs font-bold uppercase tracking-widest ${ORANGE_TEXT}`}>
              Des fonctionnalités complètes
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-[#0b1220] md:text-4xl">
              Une gestion globale de votre restaurant
            </h2>
            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#f26522]" />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            <FeatureCard
              icon={BarChart3}
              title="Ventes et encaissements"
              bullets={[
                "Suivi du chiffre d'affaires",
                'Analyse par article, catégorie, serveur, table…',
                'Tickets, panier moyen',
                'Modes de règlement',
              ]}
            >
              <MiniTable
                heads={['Date', 'Heure', 'Total']}
                rows={[
                  ['12/10/2025', '12:30', <Amount>101,00</Amount>],
                  ['12/10/2025', '13:15', <Amount>85,50</Amount>],
                  ['12/10/2025', '14:00', <Amount>156,00</Amount>],
                ]}
              />
            </FeatureCard>

            <FeatureCard
              icon={Package}
              title="Stocks et inventaires"
              bullets={[
                'Suivi des mouvements',
                'Valorisation des stocks',
                'Inventaires',
                'Alertes de stock minimum',
                'Gestion des pertes et écarts',
              ]}
            >
              <MiniTable
                heads={['Article', 'Stock', 'Prix']}
                rows={[
                  [<Tag color="text-emerald-700">● Tomate</Tag>, '25,00', '12,00'],
                  [<Tag color="text-red-700">● Mozzarella</Tag>, '12,00', '48,00'],
                  [<Tag color="text-red-700">● Salade</Tag>, '18,00', '10,00'],
                  [<Tag color={ORANGE_TEXT}>● Viande hachée</Tag>, '8,00', '65,00'],
                ]}
              />
            </FeatureCard>

            <FeatureCard
              icon={ShoppingCart}
              title="Achats et fournisseurs"
              bullets={[
                'Commandes fournisseurs',
                'Réception et contrôle',
                'Factures fournisseurs',
                "Suivi des prix d'achat",
                'Gestion des fournisseurs',
              ]}
            >
              <MiniTable
                heads={['Date', 'Fournisseur', 'Statut']}
                rows={[
                  ['12/10', 'Metro', <Tag color="text-emerald-700">Reçu</Tag>],
                  ['10/10', 'DistriFood', <Tag color="text-emerald-700">Reçu</Tag>],
                  ['08/10', 'Fresh Food', <Tag color={ORANGE_TEXT}>En cours</Tag>],
                  ['02/10', 'Boulangerie', <Tag color="text-emerald-700">Reçu</Tag>],
                ]}
              />
            </FeatureCard>

            <FeatureCard
              icon={ChefHat}
              title="Production et fiches techniques"
              bullets={[
                'Recettes et ingrédients',
                'Coûts de revient',
                'Consommation matières premières',
                'Maîtrise des pertes',
                'Suivi de la production',
              ]}
            >
              <div className="flex items-center gap-2 rounded-lg border border-orange-100 bg-orange-50 p-2">
                <div className="flex-1 text-[11px] text-slate-700">
                  <p className={`font-bold ${ORANGE_TEXT}`}>Fiche technique : Burger</p>
                  <p>Pain burger : 1,00</p>
                  <p>Viande : 1,00</p>
                  <p>Salade : 0,50</p>
                </div>
                <div className={`flex h-14 w-14 items-center justify-center rounded-lg ${ICON_BG}`}>
                  <Utensils size={24} aria-hidden="true" />
                </div>
              </div>
            </FeatureCard>

            <FeatureCard
              icon={Users}
              title="Clients et fidélité"
              bullets={[
                'Base clients centralisée',
                'Historique des achats',
                'Programmes de fidélité',
                'Analyse du comportement',
              ]}
            >
              <MiniTable
                heads={['Nom', 'Téléphone', 'Points']}
                rows={[
                  ['Karim', '0612345678', <Amount>120</Amount>],
                  ['Sara', '0661122334', <Amount>85</Amount>],
                  ['Youssef', '0609988776', <Amount>60</Amount>],
                ]}
              />
            </FeatureCard>

            <FeatureCard
              icon={TrendingUp}
              title="Rapports et statistiques"
              bullets={[
                'Ventes, annulations, retours',
                'Offerts et remises',
                'Analyse par période',
                'Export des données (Excel, PDF)',
              ]}
            >
              <div
                role="img"
                aria-label="Histogramme du chiffre d'affaires 2025-2026"
                className="flex h-20 items-end justify-around rounded-lg border border-orange-100 bg-orange-50 p-2"
              >
                {[30, 45, 35, 60, 50, 70, 55, 80, 65, 90, 75, 85].map((h, i) => (
                  <div
                    key={i}
                    className="w-2.5 rounded-t bg-gradient-to-t from-[#f26522] to-[#ffb36b]"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              <p className="mt-1 text-center text-[11px] text-slate-600">
                Chiffre d'affaires 2025-2026
              </p>
            </FeatureCard>

            <FeatureCard
              icon={Building2}
              title="Gestion multi-sites et franchises"
              bullets={[
                'Centralisation des données',
                'Comparaison des résultats',
                'Suivi en temps réel',
                'Tableaux de bord consolidés',
              ]}
            >
              <MiniTable
                heads={['Site', 'CA du jour']}
                rows={[
                  [<Tag color={ORANGE_TEXT}>● Centre</Tag>, '5 630,50'],
                  [<Tag color="text-amber-700">● Plage</Tag>, '3 240,00'],
                  [<Tag color="text-emerald-700">● Ville</Tag>, '2 180,00'],
                ]}
              />
            </FeatureCard>

            <FeatureCard
              icon={CalendarDays}
              title="Planning et réservation"
              bullets={[
                'Gestion des réservations',
                'Planning des tables',
                "Suivi de l'occupation",
                'Intégration avec la caisse',
              ]}
            >
              <MiniTable
                heads={['Heure', 'Table', 'Couverts', 'Statut']}
                rows={[
                  ['12:30', 'Table 5', '4', <Tag color="text-emerald-700">Confirmée</Tag>],
                  ['13:00', 'Table 8', '2', <Tag color="text-emerald-700">Confirmée</Tag>],
                  ['14:00', 'Table 2', '6', <Tag color="text-emerald-700">Confirmée</Tag>],
                ]}
              />
            </FeatureCard>
          </div>
        </div>
      </section>

      {/* ========== BANDE FINALE (noir) ========== */}
      <section className="relative isolate overflow-hidden border-t-4 border-[#f26522] bg-[#0b1220] py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-[#f26522]/15 blur-[90px]"
        />

        <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-3">
            {/* Accessible partout */}
            <div className="text-center">
              <h2 className="mb-5 text-xl font-bold text-white">Accessible partout</h2>
              <ul className="flex justify-center gap-8">
                {DEVICES.map(([I, label]) => (
                  <li key={label} className="flex flex-col items-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-[#ff8a1f]">
                      <I size={30} strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <span className="mt-2 text-sm font-semibold text-white/80">{label}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sans cloud */}
            <div className="text-center">
              <div className="inline-flex items-center gap-3 rounded-2xl border border-[#f26522]/40 bg-white/[0.05] px-5 py-4 text-left">
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${ICON_BG}`}>
                  <ShieldCheck size={20} aria-hidden="true" />
                </span>
                <span className="leading-tight">
                  <span className="block text-xs font-bold uppercase tracking-wide text-[#ff8a1f]">
                    Sans cloud
                  </span>
                  <span className="block text-sm font-bold text-white">
                    Vos données restent sur votre serveur
                  </span>
                </span>
              </div>
            </div>

            {/* Message final */}
            <div className="text-center">
              <div className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#d9560f] to-[#f26522] px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-orange-600/25">
                <TrendingUp className="h-5 w-5 shrink-0 text-white/90" aria-hidden="true" />
                <span className="text-left leading-tight">
                  Gérez votre restaurant en toute sérénité
                  <br />
                  <span className="font-black text-[#0b1220]">avec GMS-Back Office</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GmsCsiPage;