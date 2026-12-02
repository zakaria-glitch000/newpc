import React from "react";
import { Link } from "react-router-dom";
import {
  Smartphone,
  Settings,
  ShieldCheck,
  Wifi,
  BookOpen,
  ConciergeBell,
  Zap,
  LayoutGrid,
  Armchair,
  BarChart3,
  RefreshCw,
  Timer,
  ListChecks,
  CircleCheck,
  TrendingUp,
  Users,
  Wrench,
  Headset,
  ArrowRight,
  ChevronRight,
} from "lucide-react";

import "./Pda.css";

import pdaImage from "@/assets/21.png";
import deuxImage from "@/assets/20.png";
import troisImage from "@/assets/22.png";
import heroImage from "@/assets/csi1.jpeg";
import quatreImage from "@/assets/3.jpg";
import cinqImage from "@/assets/00.png";
import sixImage from "@/assets/4.jpg";
import tci from "@/assets/supportt.jpeg";

const cards = [
  {
    img: pdaImage,
    title: "PAD CSI",
    subtitle: "Robuste, léger et performant",
    features: [
      { icon: Smartphone, label: 'Écran tactile 5"' },
      { icon: ShieldCheck, label: "Design robuste" },
      { icon: Wifi, label: "Wi-Fi / 4G (Bluetooth)" },
    ],
  },
  {
    img: deuxImage,
    title: "Interface de commande",
    subtitle: "Simple et intuitive",
    features: [
      { icon: BookOpen, label: "Menus et catégories" },
      { icon: ConciergeBell, label: "Options et suppléments" },
      { icon: Settings, label: "Personnalisable selon votre activité" },
      { icon: Zap, label: "Prise de commande rapide" },
    ],
  },
  {
    img: troisImage,
    title: "Plan de salle",
    subtitle: "Visualisez et gérez vos tables en temps réel",
    features: [
      { icon: LayoutGrid, label: "Suivi des tables en temps réel" },
      { icon: Armchair, label: "Ouverture, transfert et regroupement" },
      { icon: BarChart3, label: "État des tables (claire et visuelle)" },
      { icon: RefreshCw, label: "Synchronisation avec la caisse CSI" },
    ],
  },
];

const advantages = [
  {
    icon: Timer,
    title: "Gain de temps",
    text: "Commandes envoyées directement en cuisine sans déplacement.",
  },
  {
    icon: ListChecks,
    title: "Meilleure organisation",
    text: "Suivi des tables et des commandes en temps réel.",
  },
  {
    icon: CircleCheck,
    title: "Moins d’erreurs",
    text: "Saisie intuitive et claire avec menus visuels.",
  },
  {
    icon: TrendingUp,
    title: "Plus de ventes",
    text: "Mise en avant des options et des produits complémentaires.",
  },
];

const flow = [
  { img: quatreImage, label: "Prise de commande sur PAD CSI" },
  { img: sixImage, label: "Affichage en cuisine sur KDS" },
  { img: cinqImage, label: "Intégration à la caisse CSI" },
];

const services = [
  { icon: Wrench, title: "Installation et paramétrage", text: "Par nos techniciens" },
  { icon: Users, title: "Formation des équipes", text: "Utilisation simple et rapide" },
  { icon: Headset, title: "Assistance technique", text: "À distance ou sur site" },
  { icon: Settings, title: "Suivi et maintenance", text: "Pour une utilisation en toute sérénité" },
];

export default function PdaPage() {
  return (
    <main className="pda-page">
      {/* HERO */}
      <section id="accueil" className="pda-hero" aria-labelledby="pda-hero-title">
        <img
          className="pda-hero__bg"
          src={heroImage}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
        />
        <div className="pda-hero__fade" aria-hidden="true" />

        <div className="pda-hero__inner">
          <span className="pda-hero__badge">
            <span className="pda-hero__dot" /> Terminal mobile CSI
          </span>

          <h1 id="pda-hero-title">
            Un service plus rapide
            <br />
            <span>au bout des mains.</span>
          </h1>

          <p className="pda-hero__desc">
            Le terminal mobile CSI vous permet de prendre les commandes
            directement à table, de les envoyer en cuisine via le KDS et de
            les intégrer à votre caisse, pour un service fluide et plus
            efficace.
          </p>

          <Link to="/#contact" className="pda-hero__cta">
            Demander une démo <ChevronRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* LES 3 PRODUITS */}
      <section id="solutions" className="pda-section" aria-labelledby="pda-products-title">
        <div className="pda-container">
          <header className="pda-head">
            <div>
              <p className="pda-eyebrow">Le terminal CSI</p>
              <h2 id="pda-products-title">Tout ce qu’il faut au bout des doigts</h2>
            </div>
            <p>Un terminal robuste, une interface simple et un plan de salle en temps réel.</p>
          </header>

          <div className="pda-phones">
            {cards.map((card, i) => (
              <article
                className={`pda-phone${i === 1 ? " pda-phone--dark" : ""}`}
                key={card.title}
              >
                <div className="pda-phone__image">
                  <span className="pda-phone__tag">0{i + 1}</span>
                  <img src={card.img} alt={card.title} loading="lazy" decoding="async" />
                </div>

                <div className="pda-phone__body">
                  <h3>{card.title}</h3>
                  <p className="pda-phone__subtitle">{card.subtitle}</p>

                  <ul className="pda-phone__features">
                    {card.features.map(({ icon: Icon, label }) => (
                      <li key={label}>
                        <Icon aria-hidden="true" />
                        <span>{label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* AVANTAGES */}
      <section className="pda-advantages">
        <div className="pda-container">
          <div className="pda-advantages__head">
            <p className="pda-eyebrow">Les avantages pour votre établissement</p>
            <h2>Un service plus fluide et plus efficace</h2>
          </div>

          <div className="pda-advantages__grid">
            {advantages.map(({ icon: Icon, title, text }) => (
              <article className="pda-advantage" key={title}>
                <Icon aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTION CONNECTÉE */}
      <section id="fonctionnement" className="pda-flow-band">
        <div className="pda-container">
          <p className="pda-eyebrow">Une solution connectée</p>
          <h2>
            De la table à la cuisine, <span>sans délai</span>
          </h2>

          <div className="pda-flow">
            {flow.map((step, i) => (
              <React.Fragment key={step.label}>
                <figure className="pda-flow__step">
                  <div className="pda-flow__image">
                    <img src={step.img} alt={step.label} loading="lazy" decoding="async" />
                  </div>
                  <figcaption>
                    <span>0{i + 1}</span>
                    {step.label}
                  </figcaption>
                </figure>
                {i < flow.length - 1 && (
                  <ArrowRight className="pda-flow__arrow" strokeWidth={2.4} aria-hidden="true" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ACCOMPAGNEMENT */}
      <section className="pda-section">
        <div className="pda-container pda-support">
          <div className="pda-support__image">
            <img src={tci} alt="Notre accompagnement" loading="lazy" decoding="async" />
          </div>

          <div className="pda-support__content">
            <p className="pda-eyebrow">Notre accompagnement</p>
            <h2>Installation, formation et support</h2>
            <p className="pda-support__intro">
              Notre équipe technique vous accompagne à chaque étape pour une
              mise en service rapide et une utilisation en toute sérénité.
            </p>

            <ul className="pda-support__list">
              {services.map(({ icon: Icon, title, text }) => (
                <li key={title}>
                  <Icon aria-hidden="true" />
                  <div>
                    <h4>{title}</h4>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <Link to="/#contact" className="pda-btn">
              Demander une démonstration <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}