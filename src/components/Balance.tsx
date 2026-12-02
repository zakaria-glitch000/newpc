import {
  Zap,
  Target,
  CheckCircle2,
  TrendingUp,
  Scale,
  Barcode,
  Coins,
  FileText,
  PieChart,
  Settings,
  Wrench,
  Users,
  Headphones,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./Balance.css";
import heroImage from "@/assets/bannbl.jpeg";
import integratedImage from "@/assets/71.jpeg";
import fruitsImage from "@/assets/72.jpeg";
import boucherieImage from "@/assets/73.jpeg";
import poissonnerieImage from "@/assets/74.jpeg";
import epicerieImage from "@/assets/75.jpeg";
import rayonsImage from "@/assets/76.jpeg";
import tbal from "@/assets/supportt.jpeg";

const IMG = {
  hero: heroImage,
  integrated: integratedImage,
  fruits: fruitsImage,
  boucherie: boucherieImage,
  poissonnerie: poissonnerieImage,
  epicerie: epicerieImage,
  rayons: rayonsImage,
};

const advantages = [
  {
    icon: Zap,
    title: "Encaissement plus rapide",
    text: "La pesée s'intègre automatiquement dans INNOSHOP.",
  },
  {
    icon: Target,
    title: "Moins d'erreurs",
    text: "Prix et poids transmis directement à la caisse.",
  },
  {
    icon: CheckCircle2,
    title: "Gestion simplifiée",
    text: "Mise à jour des prix et produits depuis INNOSHOP.",
  },
  {
    icon: TrendingUp,
    title: "Adaptée à votre commerce",
    text: "Fruits et légumes, boucherie, poissonnerie, rayons frais, épicerie…",
  },
];

const features = [
  {
    icon: Scale,
    title: "Pesée en temps réel",
    text: "Affichage clair du poids et du prix sur la balance et à l'écran de la caisse.",
  },
  {
    icon: Barcode,
    title: "Articles par code ou par famille",
    text: "Fruits et légumes, viandes, poissons, produits en vrac.",
  },
  {
    icon: Coins,
    title: "Mise à jour des prix",
    text: "Depuis INNOSHOP, sans intervention sur la balance.",
  },
  {
    icon: FileText,
    title: "Intégration caisse",
    text: "Le produit est ajouté automatiquement dans le ticket.",
  },
  {
    icon: PieChart,
    title: "Suivi des ventes",
    text: "Statistiques par article, par rayon ou par période.",
  },
];

const sectors = [
  { img: IMG.fruits, label: "Fruits et légumes" },
  { img: IMG.boucherie, label: "Boucherie" },
  { img: IMG.poissonnerie, label: "Poissonnerie" },
  { img: IMG.epicerie, label: "Épicerie et produits en vrac" },
  { img: IMG.rayons, label: "Rayons frais" },
];

const support = [
  { icon: Wrench, label: "Installation et paramétrage" },
  { icon: Users, label: "Formation des équipes" },
  { icon: Headphones, label: "Assistance technique" },
  { icon: Settings, label: "Suivi et maintenance" },
];

export default function BalancePage() {
  return (
    <main className="bl-page">
      {/* =====================================================
          HERO
      ===================================================== */}
      <header className="bl-hero" aria-labelledby="bl-hero-title">
        <img
          className="bl-hero__bg"
          src={IMG.hero}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
        />
        <div className="bl-hero__fade" aria-hidden="true" />

        <div className="bl-hero__content">
          <span className="bl-hero__badge">
            <span className="bl-hero__dot" /> Balance connectée
          </span>

          <h1 id="bl-hero-title" className="bl-hero__title">
            Une pesée rapide
            <br />
            <span>et une gestion simplifiée.</span>
          </h1>

          <p className="bl-hero__text">
            Notre balance électronique est directement connectée à notre logiciel INNOSHOP pour un
            encaissement rapide, fiable et sans erreur. Une solution idéale pour les supermarchés,
            épiceries, boucheries, fruits et légumes, poissonneries et commerces alimentaires.
          </p>

          <Link to="/#contact" className="bl-hero__cta">
            Demander une démo <ChevronRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </header>

      {/* =====================================================
          AVANTAGES
      ===================================================== */}
      <section id="avantages" className="bl-advantages" aria-label="Les avantages de la balance connectée">
        <div className="bl-container bl-advantages__grid">
          {advantages.map(({ icon: Icon, title, text }, i) => (
            <article className="bl-advantage" key={title}>
              <span className="bl-advantage__num">0{i + 1}</span>
              <span className="bl-advantage__icon">
                <Icon size={26} aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* =====================================================
          SOLUTION INTÉGRÉE
      ===================================================== */}
      <section className="bl-integrated">
        <div className="bl-container bl-integrated__inner">
          <div className="bl-integrated__text">
            <p className="bl-eyebrow">Une solution intégrée</p>

            <h2>
              Balance + INNOSHOP <span>en parfaite synchronisation</span>
            </h2>

            <p className="bl-integrated__desc">
              Le poids, le prix et la référence article sont automatiquement
              envoyés à la caisse. Vous gagnez du temps et vous sécurisez vos
              ventes.
            </p>

            <Link to="/#contact" className="bl-btn bl-btn--orange">
              Demander un devis
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div className="bl-integrated__visual">
            <div className="bl-integrated__frame">
              <img
                src={IMG.integrated}
                alt="Balance et caisse INNOSHOP synchronisées"
                loading="lazy"
                decoding="async"
              />
            </div>

            <span className="bl-caption bl-caption--left">
              <svg className="bl-caption__arrow" viewBox="0 0 210 40" aria-hidden="true">
                <path
                  d="M4 36 C4 22 12 18 26 18 C90 18 150 16 196 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M184 2 L198 5 L190 17"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M4 36 L0 26 M4 36 L12 31"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              Transmission automatique
              <br />
              du poids et du prix
            </span>

            <span className="bl-caption bl-caption--right">
              <svg className="bl-caption__arrow" viewBox="0 0 120 40" aria-hidden="true">
                <path
                  d="M4 10 C30 -2 80 -2 104 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M92 22 L106 27 L108 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Encaissement direct
              <br />
              dans INNOSHOP
            </span>
          </div>
        </div>
      </section>

      {/* =====================================================
          FONCTIONNALITÉS
      ===================================================== */}
      <section className="bl-section">
        <div className="bl-container bl-features">
          <div className="bl-features__panel">
            <p className="bl-eyebrow">Les fonctionnalités</p>
            <h2>
              Tout ce qu'il vous faut <span>pour une gestion efficace</span>
            </h2>
            <strong className="bl-features__count">
              {String(features.length).padStart(2, "0")}
            </strong>
            <span className="bl-features__count-label">fonctionnalités clés</span>
          </div>

          <ol className="bl-features__grid">
            {features.map(({ icon: Icon, title, text }, i) => (
              <li className="bl-feature" key={title}>
                <span className="bl-feature__num">0{i + 1}</span>
                <span className="bl-feature__icon">
                  <Icon size={26} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* =====================================================
          SECTEURS D'ACTIVITÉ
      ===================================================== */}
      <section className="bl-sectors">
        <div className="bl-container">
          <header className="bl-head">
            <div>
              <p className="bl-eyebrow">Idéal pour tous les professionnels du retail</p>
              <h2>Une solution adaptée à votre métier</h2>
            </div>
          </header>

          <div className="bl-sectors__grid">
            {sectors.map(({ img, label }) => (
              <figure className="bl-sector" key={label}>
                <div className="bl-sector__image">
                  <img src={img} alt={label} loading="lazy" decoding="async" />
                </div>
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          ACCOMPAGNEMENT
      ===================================================== */}
      <section className="bl-section">
        <div className="bl-container bl-support">
          <div className="bl-support__image">
            <img src={tbal} alt="Notre accompagnement" loading="lazy" decoding="async" />
          </div>

          <div className="bl-support__content">
            <p className="bl-eyebrow">Notre accompagnement</p>
            <h2>Installation, formation et support</h2>
            <p className="bl-support__intro">
              Notre équipe technique vous accompagne à chaque étape pour une mise en service rapide
              et une utilisation en toute sérénité.
            </p>

            <ul className="bl-support__list">
              {support.map(({ icon: Icon, label }) => (
                <li key={label}>
                  <Icon size={26} aria-hidden="true" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>

            <Link to="/#contact" className="bl-btn">
              Demander une démonstration <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}