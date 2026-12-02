import React from "react";
import { Link } from "react-router-dom";
import {
  Barcode,
  Box,
  ClipboardList,
  RefreshCw,
  Search,
  PackagePlus,
  Truck,
  ArrowLeftRight,
  Wrench,
  Users,
  Headset,
  Settings,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import "./Stock.css";

import heroImage from "@/assets/p2.jpg";
import c1 from "@/assets/c1.jpeg";
import c2 from "@/assets/c2.jpeg";
import c3 from "@/assets/c3.jpeg";
import c4 from "@/assets/c4.jpeg";
import tpda from "@/assets/supportt.jpeg";

import a1 from "@/assets/ep.jpeg";
import a2 from "@/assets/chlada.jpeg";
import a3 from "@/assets/73.jpeg";
import a4 from "@/assets/75.jpeg";
import a5 from "@/assets/commsp.jpeg";

const heroPoints = [
  { icon: Barcode, text: "Lecture codes-barres rapide et fiable" },
  { icon: PackagePlus, text: "Saisie et création des articles" },
  { icon: ClipboardList, text: "Inventaires simplifiés et précis" },
  { icon: RefreshCw, text: "Synchronisation en temps réel avec INNOSHOP" },
];

const features = [
  { icon: PackagePlus, title: "Saisie des articles", text: "Ajoutez rapidement de nouveaux produits (code, prix, famille, libellé...)." },
  { icon: Barcode, title: "Lecture de codes-barres", text: "Lecture rapide et fiable des codes produits, EAN, QR Code..." },
  { icon: Box, title: "Inventaire", text: "Réalisez vos inventaires en quelques clics avec un comptage rapide et précis." },
  { icon: Truck, title: "Réception", text: "Enregistrez vos entrées de marchandises et mettez à jour vos stocks." },
  { icon: ArrowLeftRight, title: "Transfert", text: "Gérez les mouvements de stock entre vos magasins ou vos zones de stockage." },
  { icon: Search, title: "Consultation", text: "Visualisez les quantités, les emplacements et les informations produits." },
];

const steps = [
  {
    img: c1,
    title: "Choix de l’opération",
    text: "Saisie, inventaire, réception...",
  },
  {
    img: c2,
    title: "Saisie ou scan",
    text: "Entrez les informations ou scannez le code-barres.",
  },
  {
    img: c3,
    title: "Comptage rapide",
    text: "Scannez vos produits et validez les quantités.",
  },
  {
    img: c4,
    title: "Mise à jour automatique",
    text: "Vos données sont directement synchronisées avec INNOSHOP.",
  },
];

const shops = [
  { img: a1, label: "Supermarchés indépendants" },
  { img: a2, label: "Épiceries et primeurs" },
  { img: a3, label: "Boucheries et charcuteries" },
  { img: a4, label: "Fromageries" },
  { img: a5, label: "Commerces spécialisés" },
];

const support = [
  { icon: Wrench, text: "Installation et paramétrage" },
  { icon: Users, text: "Formation des équipes" },
  { icon: Headset, text: "Assistance technique" },
  { icon: Settings, text: "Suivi et maintenance" },
];

export default function StockPage() {
  return (
    <main className="stk-page">
      {/* HERO */}
      <header className="stk-hero" aria-labelledby="stk-hero-title">
        <img
          className="stk-hero__bg"
          src={heroImage}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
        />
        <div className="stk-hero__fade" aria-hidden="true" />

        <div className="stk-hero__inner">
          <span className="stk-hero__badge">
            <span className="stk-hero__dot" /> Terminal de saisie
          </span>

          <h1 id="stk-hero-title">
            Maîtrisez vos stocks
            <br />
            <span>avec INNOSHOP.</span>
          </h1>

          <p className="stk-hero__text">
            Notre terminal de saisie est connecté à votre logiciel INNOSHOP
            pour vous permettre de saisir vos articles, réaliser vos
            inventaires, contrôler vos réceptions et mettre à jour vos stocks
            rapidement et en toute fiabilité.
          </p>

          <Link to="/#contact" className="stk-hero__cta">
            Demander une démo <ChevronRight aria-hidden="true" />
          </Link>
        </div>
      </header>

      {/* POINTS CLÉS */}
      <section className="stk-points" aria-label="Les points clés du terminal de saisie">
        <ul className="stk-container stk-points__list">
          {heroPoints.map(({ icon: Icon, text }) => (
            <li key={text}>
              <Icon aria-hidden="true" />
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* FONCTIONNALITÉS */}
      <section className="stk-section" aria-labelledby="stk-features-title">
        <div className="stk-container">
          <header className="stk-head">
            <div>
              <p className="stk-eyebrow">Les fonctionnalités</p>
              <h2 id="stk-features-title">Un terminal polyvalent pour toutes vos opérations</h2>
            </div>
          </header>

          <ol className="stk-features">
            {features.map(({ icon: Icon, title, text }, i) => (
              <li className="stk-feature" key={title}>
                <span className="stk-feature__num">0{i + 1}</span>
                <div className="stk-feature__icon">
                  <Icon strokeWidth={1.9} aria-hidden="true" />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FONCTIONNEMENT */}
      <section className="stk-flow-band">
        <div className="stk-container">
          <p className="stk-eyebrow">Un fonctionnement simple</p>
          <h2>
            De la saisie à la mise à jour <span>dans INNOSHOP</span>
          </h2>

          <div className="stk-steps">
            {steps.map((s, i) => (
              <React.Fragment key={s.title}>
                <div className="stk-step">
                  <div className="stk-step__image">
                    <span className="stk-step__num">0{i + 1}</span>
                    <img src={s.img} alt={s.title} loading="lazy" decoding="async" />
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
                {i < steps.length - 1 && (
                  <ArrowRight className="stk-steps__arrow" strokeWidth={2.4} aria-hidden="true" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* COMMERCES */}
      <section className="stk-shops">
        <div className="stk-container">
          <header className="stk-head">
            <div>
              <p className="stk-eyebrow">Idéal pour tous les commerces</p>
              <h2>Une solution adaptée à votre activité</h2>
            </div>
          </header>

          <div className="stk-shops__grid">
            {shops.map((s) => (
              <figure className="stk-shop" key={s.label}>
                <div className="stk-shop__image">
                  <img src={s.img} alt={s.label} loading="lazy" decoding="async" />
                </div>
                <figcaption>{s.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ACCOMPAGNEMENT */}
      <section className="stk-section">
        <div className="stk-container stk-support">
          <div className="stk-support__image">
            <img src={tpda} alt="Notre accompagnement" loading="lazy" decoding="async" />
          </div>

          <div className="stk-support__content">
            <p className="stk-eyebrow">Notre accompagnement</p>
            <h2>Installation, formation et support</h2>
            <p className="stk-support__intro">
              Notre équipe technique vous accompagne à chaque étape pour une
              mise en service rapide et une utilisation en toute sérénité.
            </p>

            <ul className="stk-support__list">
              {support.map(({ icon: Icon, text }) => (
                <li key={text}>
                  <Icon aria-hidden="true" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>

            <Link to="/#contact" className="stk-btn">
              Demander une démonstration <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}