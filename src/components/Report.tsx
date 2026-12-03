import React from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  BarChart3, Clock, Smartphone, ShieldCheck, AlertCircle, RotateCcw, Gift,
  CalendarDays, Star, CreditCard, Share2, Laptop, Tablet, Check, MessageCircle,
} from 'lucide-react';
import heroImage from '@/assets/rrpp.jpeg'; // <- mets ici l'image du hero Reporting
import crsImage from '@/assets/crs.png';

/* ---------- Constantes ---------- */
const WHATSAPP_URL = 'https://wa.me/212661973253';
const ORANGE = '#f26522';
const ORANGE_LIGHT = '#ff8a1f';
const ORANGE_SOFT = '#ffb36b';
const BLACK_2 = '#111113';
const ORANGE_TEXT = 'text-[#c24e08]'; // orange lisible sur fond clair

const ICON_GRADIENTS = ['from-[#ff8a1f] to-[#f26522]', 'from-[#ffb36b] to-[#f26522]'];

/* ---------- Composants ---------- */

const Icon = ({ i = 0, children }: { i?: number; children: React.ReactNode }) => (
  <div
    aria-hidden="true"
    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-white shadow-md shadow-orange-500/30 ${ICON_GRADIENTS[i % 2]}`}
  >
    {children}
  </div>
);

type MiniTableProps = {
  title: string;
  color: string;
  heads: string[];
  rows: string[][];
  redCol?: number;
};

const MiniTable = ({ title, color, heads, rows, redCol }: MiniTableProps) => (
  <div className="mt-3 overflow-x-auto rounded-lg border border-orange-100 bg-orange-50 p-2 text-[11px]">
    <div className="mb-1.5 flex items-center gap-1.5 font-semibold text-[#0b1220]">
      <span className="h-2.5 w-2.5 rounded-sm" style={{ background: color }} aria-hidden="true" />
      {title}
    </div>
    <table className="w-full">
      <thead>
        <tr className="text-left text-slate-600">
          {heads.map((h) => (
            <th key={h} className="pb-1 pr-2 font-medium">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className="border-t border-orange-100">
            {r.map((c, j) => (
              <td
                key={j}
                className={`py-1 pr-2 ${j === redCol ? 'font-medium text-red-700' : 'text-slate-700'}`}
              >
                {c}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

type FeatureCardProps = {
  icon: React.ReactNode;
  i: number;
  title: string;
  text: string;
  children: React.ReactNode;
};

const FeatureCard = ({ icon, i, title, text, children }: FeatureCardProps) => (
  <article className="rounded-2xl border border-slate-200 border-t-[3px] border-t-[#f26522] bg-white p-4 shadow-lg shadow-black/5 transition-all hover:-translate-y-0.5 hover:border-[#f26522] hover:shadow-orange-500/20">
    <div className="flex gap-3">
      <Icon i={i}>{icon}</Icon>
      <div>
        <h3 className="text-[15px] font-bold text-[#0b1220]">{title}</h3>
        <p className="mt-1 text-xs leading-snug text-slate-600">{text}</p>
      </div>
    </div>
    {children}
  </article>
);

const Bars = ({ n = 28, colors = [ORANGE, ORANGE_SOFT], h = 'h-24' }: { n?: number; colors?: string[]; h?: string }) => (
  <div className={`flex items-end gap-[3px] ${h}`} aria-hidden="true">
    {Array.from({ length: n }).map((_, i) => (
      <div
        key={i}
        className="flex-1 rounded-t-sm"
        style={{ height: `${25 + ((i * 37) % 70)}%`, background: colors[i % colors.length] }}
      />
    ))}
  </div>
);

const Donut = ({ stops, size = 110 }: { stops: string; size?: number }) => (
  <div
    aria-hidden="true"
    className="relative shrink-0 rounded-full"
    style={{ width: size, height: size, background: `conic-gradient(${stops})` }}
  >
    <div className="absolute inset-[22%] rounded-full bg-orange-50" />
  </div>
);

/* ---------- Données ---------- */
const PAY_STOPS = `${ORANGE} 0 45%, ${ORANGE_LIGHT} 45% 75%, ${ORANGE_SOFT} 75% 90%, ${BLACK_2} 90% 100%`;
const PAY_LEGEND: [string, string, string][] = [
  [ORANGE, 'CB', '45%'],
  [ORANGE_LIGHT, 'Espèces', '30%'],
  [ORANGE_SOFT, 'Tickets', '15%'],
  [BLACK_2, 'Autres', '10%'],
];
const TOP_SALES: [string, number, number][] = [
  ['Burger', 520, 100],
  ['Pizza', 480, 90],
  ['Salade', 320, 62],
  ['Frites', 280, 54],
  ['Boisson', 250, 48],
];
const HERO_POINTS: [LucideIcon, string, string][] = [
  [BarChart3, 'Vision globale', 'de votre activité'],
  [Clock, 'En temps réel', '24h/24 - 7j/7'],
  [Smartphone, 'Accessible', 'sur tous vos appareils'],
  [ShieldCheck, 'Données sécurisées', 'en local, sans cloud'],
];
const DEVICES: [LucideIcon, string][] = [
  [Laptop, 'Ordinateur'],
  [Tablet, 'Tablette'],
  [Smartphone, 'Mobile'],
];
const MONTHS = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'];
const SITES: [string, string, boolean][] = [
  ['Restaurant Centre', '5 630.50', true],
  ['Restaurant Plage', '3 240.00', false],
  ['Café Ville', '2 180.00', false],
];

/* ---------- Page ---------- */

export default function OraliReporting() {
  return (
    <div className="w-full overflow-hidden bg-white font-sans text-slate-800 selection:bg-[#f26522] selection:text-white">
      {/* ================= HERO ================= */}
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
              Reporting
            </span>

            <h1 className="mt-5 text-4xl font-black leading-tight tracking-tight text-white md:text-5xl xl:text-6xl">
              Toutes les informations de votre activité{' '}
              <span className="text-orange-400">au même endroit</span>
            </h1>

            <p className="mt-5 max-w-xl text-base text-white/85 md:text-lg">
              Un suivi complet et détaillé de votre établissement, accessible partout, à tout
              moment, sur ordinateur, tablette et mobile.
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
              alt="Tableau de bord Reporting : ventes, annulations, retours et répartition des règlements"
              decoding="async"
              className="mx-auto max-h-[380px] w-full rounded-xl border-b-[5px] border-[#f26522] object-contain shadow-2xl shadow-black/50"
            />
          </figure>
        </div>
      </header>

      {/* Bande points forts (noir) */}
      <section aria-label="Points forts" className="border-y-4 border-[#f26522] bg-[#0b1220]">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-6 py-5 lg:grid-cols-4 lg:px-12">
          {HERO_POINTS.map(([I, t, s], i) => (
            <li key={t} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-3">
              <span
                aria-hidden="true"
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-white shadow-md shadow-orange-500/30 ${ICON_GRADIENTS[i % 2]}`}
              >
                <I size={18} />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-bold leading-tight text-white">{t}</span>
                <span className="mt-0.5 block text-xs leading-tight text-white/70">{s}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* ================= FONCTIONNALITÉS ================= */}
      <section className="bg-[#f4f5f7] px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className={`text-xs font-bold uppercase tracking-widest ${ORANGE_TEXT}`}>
              Des fonctionnalités complètes
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-[#0b1220] md:text-4xl">
              Un contrôle total de votre établissement
            </h2>
            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#f26522]" />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <FeatureCard
              i={0}
              icon={<BarChart3 size={20} />}
              title="Ventes détaillées"
              text="Consultez toutes vos ventes en détail : tickets, articles, modes de règlement, TVA…"
            >
              <MiniTable
                title="Ventes"
                color={ORANGE}
                heads={['Date', 'Ticket', 'Article', 'Qté', 'Total']}
                rows={[
                  ['2026-10-13', '10346', 'Burger', '1', '15.00'],
                  ['2026-10-13', '10346', 'Burger', '1', '16.00'],
                  ['2026-10-13', '10347', 'Salade', '1', '9.00'],
                  ['2026-10-13', '10348', 'Dessert', '1', '10.00'],
                ]}
              />
            </FeatureCard>

            <FeatureCard
              i={1}
              icon={<AlertCircle size={20} />}
              title="Annulations"
              text="Suivez les annulations par article, par utilisateur et par motif."
            >
              <MiniTable
                title="Annulations"
                color="#ef4444"
                heads={['Date', 'Ticket', 'Article', 'Utilisateur', 'Montant']}
                rows={[
                  ['2026-10-13', '10348', 'Pizza', 'Manager', '25.00'],
                  ['2026-10-13', '10348', 'Salade', 'Manager', '8.00'],
                  ['2026-10-13', '10348', 'Boisson', 'Manager', '12.00'],
                  ['2026-10-13', '10348', 'Dessert', 'Manager', '6.00'],
                ]}
              />
            </FeatureCard>

            <FeatureCard
              i={0}
              icon={<RotateCcw size={20} />}
              title="Retours et pertes"
              text="Analysez les retours, pertes et motifs pour mieux maîtriser vos coûts."
            >
              <MiniTable
                title="Retours"
                color={ORANGE_LIGHT}
                redCol={3}
                heads={['Date', 'Article', 'Quantité', 'Montant']}
                rows={[
                  ['2026-10-13', 'Burger', '-1', '-15.00'],
                  ['2026-10-13', 'Frites', '-1', '-8.00'],
                  ['2026-10-13', 'Salade', '-2', '-18.00'],
                  ['2026-10-13', 'Boisson', '-1', '-5.00'],
                ]}
              />
            </FeatureCard>

            <FeatureCard
              i={1}
              icon={<Gift size={20} />}
              title="Offres et remises"
              text="Visualisez l'impact de vos offres commerciales et remises sur votre chiffre d'affaires."
            >
              <MiniTable
                title="Offerts / remises"
                color="#f59e0b"
                redCol={3}
                heads={['Date', 'Type', 'Article', 'Montant']}
                rows={[
                  ['2026-10-13', 'Offert', 'Café', '0.00'],
                  ['2026-10-13', 'Remise', 'Pizza', '-10.00'],
                  ['2026-10-13', 'Offert', 'Dessert', '0.00'],
                  ['2026-10-13', 'Remise', 'Menu', '-15.00'],
                ]}
              />
            </FeatureCard>

            <FeatureCard
              i={1}
              icon={<CalendarDays size={20} />}
              title="Analyse par période"
              text="Comparez votre chiffre d'affaires par jour, semaine, mois ou année."
            >
              <div className="mt-3 rounded-lg border border-orange-100 bg-orange-50 p-2 text-[11px]">
                <div className="mb-1 font-semibold text-[#0b1220]">Comparatif CA</div>
                <div className="mb-1 flex gap-3 text-slate-600">
                  <span><i className="mr-1 inline-block h-2 w-2" style={{ background: ORANGE }} />CA 2026</span>
                  <span><i className="mr-1 inline-block h-2 w-2" style={{ background: ORANGE_SOFT }} />CA 2025</span>
                </div>
                <Bars n={24} />
                <div className="mt-1 flex justify-between text-[10px] text-slate-600" aria-hidden="true">
                  {MONTHS.map((m) => (
                    <span key={m}>{m}</span>
                  ))}
                </div>
              </div>
            </FeatureCard>

            <FeatureCard
              i={0}
              icon={<Star size={20} />}
              title="Meilleures ventes"
              text="Identifiez vos articles, catégories et menus les plus vendus."
            >
              <div className="mt-3 rounded-lg border border-orange-100 bg-orange-50 p-2 text-[11px]">
                <div className="mb-1.5 font-semibold text-[#0b1220]">Top des ventes</div>
                {TOP_SALES.map(([n, v, w], i) => (
                  <div key={n} className="flex items-center gap-2 border-t border-orange-100 py-[5px] text-slate-700">
                    <span className="w-3 text-slate-500">{i + 1}</span>
                    <span className="w-14">{n}</span>
                    <div className="flex-1" aria-hidden="true">
                      <div className="h-2 rounded-sm bg-gradient-to-r from-[#f26522] to-[#ffb36b]" style={{ width: `${w}%` }} />
                    </div>
                    <span className="w-8 text-right font-medium text-[#0b1220]">{v}</span>
                  </div>
                ))}
              </div>
            </FeatureCard>

            <FeatureCard
              i={1}
              icon={<CreditCard size={20} />}
              title="Ventes par règlement"
              text="Analysez vos encaissements par mode de règlement (espèces, carte, titres, …)."
            >
              <div className="mt-3 rounded-lg border border-orange-100 bg-orange-50 p-2 text-[11px]">
                <div className="mb-1.5 font-semibold text-[#0b1220]">Répartition des règlements</div>
                <div className="flex items-center gap-3">
                  <Donut size={90} stops={PAY_STOPS} />
                  <div className="flex-1 space-y-1.5 text-slate-700">
                    {PAY_LEGEND.map(([c, n, p]) => (
                      <div key={n} className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5">
                          <i className="inline-block h-2 w-2 rounded-full" style={{ background: c }} />
                          {n}
                        </span>
                        <span>{p}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </FeatureCard>

            <FeatureCard
              i={0}
              icon={<Share2 size={20} />}
              title="Multi-sites"
              text="Pilotez plusieurs points de vente depuis une seule interface."
            >
              <div className="mt-3 rounded-lg border border-orange-100 bg-orange-50 p-2 text-[11px] text-slate-700">
                <div className="mb-1.5 font-semibold text-[#0b1220]">Sélection du point de vente</div>
                <div className="mb-2 flex justify-between rounded border border-orange-200 bg-white px-2 py-1">
                  Tous les établissements <span aria-hidden="true">⌄</span>
                </div>
                {SITES.map(([n, v, c]) => (
                  <div key={n} className="flex items-center justify-between py-1">
                    <span className="flex items-center gap-1.5">
                      <i
                        aria-hidden="true"
                        className={`inline-flex h-3 w-3 items-center justify-center rounded-sm border ${
                          c ? 'border-[#f26522] bg-[#f26522] text-white' : 'border-orange-300 bg-white'
                        }`}
                      >
                        {c && <Check size={9} />}
                      </i>
                      {n}
                    </span>
                    <span>{v}</span>
                  </div>
                ))}
                <div className="mt-1 flex justify-between border-t border-orange-200 pt-1 font-bold text-[#0b1220]">
                  <span>Total Général</span>
                  <span>11 050.50</span>
                </div>
              </div>
            </FeatureCard>
          </div>
        </div>
      </section>

      {/* ================= BANDE FINALE (noir) ================= */}
      <section className="relative isolate overflow-hidden border-t-4 border-[#f26522] bg-[#0b1220] px-6 py-12 lg:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-[#f26522]/15 blur-[90px]"
        />

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* WhatsApp */}
          <div className="relative flex min-h-[220px] flex-col items-center gap-2 overflow-hidden rounded-3xl bg-gradient-to-br from-[#ff8a1f] to-[#f26522] text-white shadow-xl shadow-orange-500/25 sm:flex-row lg:col-span-5">
            <div aria-hidden="true" className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
            <div className="relative flex w-full shrink-0 items-center justify-center p-3 sm:w-[45%]">
              <img
                src={crsImage}
                alt="Rapports reçus sur WhatsApp"
                loading="lazy"
                decoding="async"
                className="h-44 w-44 scale-110 object-contain drop-shadow-2xl"
              />
            </div>
            <div className="relative flex-1 px-6 pb-6 sm:py-4 sm:pl-0 sm:pr-6">
              <h3 className="text-xl font-bold leading-tight">Recevez vos rapports sur WhatsApp</h3>
              <p className="mt-2 text-sm leading-snug text-white/90">
                Recevez automatiquement vos rapports quotidiens ou horaires directement sur WhatsApp.
              </p>
            </div>
          </div>

          {/* Appareils */}
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold uppercase tracking-wide text-[#ff8a1f]">Accessible partout</p>
            <h3 className="mb-4 text-2xl font-extrabold text-white">Sur tous vos appareils</h3>
            <ul className="flex justify-around text-[#ff8a1f]">
              {DEVICES.map(([I, l]) => (
                <li key={l} className="text-center">
                  <span className="mx-auto flex h-[72px] w-[72px] items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06]">
                    <I size={40} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="mt-2 block text-xs text-white/80">{l}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Sécurité */}
          <div className="rounded-2xl border border-[#f26522]/40 bg-white/[0.05] p-4 lg:col-span-3">
            <div className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#f26522] text-white shadow-md shadow-orange-500/30"
              >
                <ShieldCheck size={20} />
              </span>
              <div>
                <div className="text-xs font-semibold uppercase text-[#ff8a1f]">Solution sécurisée</div>
                <div className="text-sm font-bold leading-tight text-white">pour le suivi de vos chiffres</div>
              </div>
            </div>
            <ul className="mt-3 space-y-1.5 text-xs text-white/80">
              {[
                'Vos données restent sur votre serveur',
                'Accès local ou à distance sécurisé',
                'Analyses & statistiques en temps réel',
                'Une solution performante et fiable',
              ].map((t) => (
                <li key={t} className="flex gap-1.5">
                  <Check size={14} className="shrink-0 text-[#ff8a1f]" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}