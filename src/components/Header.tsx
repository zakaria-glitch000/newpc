import { useEffect, useState, useCallback, useRef } from 'react';
import type { MouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ChevronDown,
  Calendar,
  Utensils,
  ShoppingBag,
  Sparkles,
  Shirt,
  Coffee,
  Croissant,
  Gamepad2,
  Pizza,
  Beef,
  Salad,
  Wine,
  Music,
  Store,
  Apple,
  Cigarette,
  Armchair,
  Sprout,
  Dumbbell,
  Factory,
  Network,
  HeartPulse,
  ScanFace,
  Scissors,
  Footprints,
  WashingMachine,
  Brush,
  Package,
  Calculator,
  Monitor,
  ConciergeBell,
  Hand,
  Coins,
  Printer,
  Scale,
  Barcode,
} from 'lucide-react';

import { Link, useLocation, useNavigate } from 'react-router-dom';
import { NAV_LINKS } from '@/data/content';
import { Logo } from './ui/Logo';

const WHATSAPP_NUMBER = '212661973253';

// ======================================================
// CATÉGORIES ET SOUS-CATÉGORIES
// ======================================================

const COMMERCE_CATEGORIES = [
  {
    title: 'Restauration',
    categoryKey: 'restauration',
    icon: Utensils,
    items: [
      { label: 'Restauration', slug: 'restauration', icon: Utensils },
      { label: 'Café - Glacier', slug: 'cafe-glacier', icon: Coffee },
      { label: 'Boulangerie', slug: 'boulangerie', icon: Croissant },
      { label: 'Loisir', slug: 'Loisir', icon: Gamepad2 },
      { label: 'Fast food', slug: 'fast-food', icon: Store },
      { label: 'Pizzeria', slug: 'pizzeria', icon: Pizza },
      { label: 'Burger', slug: 'burger', icon: Beef },
      { label: 'Bar à salade', slug: 'bar-a-salad', icon: Salad },
      { label: 'Bar-lounge', slug: 'bar-lounge', icon: Wine },
      { label: 'Night club', slug: 'night-club', icon: Music },
    ],
  },
  {
    title: 'Retail',
    categoryKey: 'retail',
    icon: ShoppingBag,
    items: [
      { label: 'Textile et chaussure', slug: 'textile-chaussure', icon: Shirt },
      { label: 'Métiers de bouche', slug: 'metiers-de-bouche', icon: Beef },
      { label: 'Supérette et alimentation', slug: 'superette-alimentation', icon: Apple },
      { label: 'Cigarette Électronique', slug: 'cigarette-electronique', icon: Cigarette },
      { label: 'Caviste', slug: 'caviste', icon: Wine },
      { label: 'Équipement du foyer', slug: 'equipement-foyer', icon: Armchair },
      {
        label: 'Jardinerie, Bricolage et animalerie',
        slug: 'jardinerie-bricolage-animalerie',
        icon: Sprout,
      },
      { label: 'Sport et loisirs', slug: 'sport-loisirs', icon: Dumbbell },
      { label: 'Gestion de production', slug: 'gestion-production', icon: Factory },
      { label: 'Franchises & multisites', slug: 'franchises-multisites', icon: Network },
    ],
  },
  {
    title: 'Beauté & Bien-être',
    categoryKey: 'beaute-bien-etre',
    icon: Sparkles,
    items: [
      { label: 'Salon de coiffure', slug: 'salon-de-coiffure', icon: Scissors },
      { label: 'SPA & Pilates', slug: 'spa', icon: Sparkles },
      {
        label: 'Centre de remise en forme',
        slug: 'centre-remise-en-forme',
        icon: HeartPulse,
      },
      { label: 'Centre de laser', slug: 'centre-de-laser', icon: ScanFace },
      {
        label: "Institut d'esthétique",
        slug: 'institut-esthetique',
        icon: Brush,
      },
    ],
  },
  {
    title: 'Pressing',
    categoryKey: 'pressing',
    icon: Shirt,
    items: [
      { label: 'Blanchisserie', slug: 'blanchisserie', icon: WashingMachine },
      { label: 'Cordonnerie', slug: 'cordonnerie', icon: Footprints },
      { label: 'Teinturier', slug: 'teinturier', icon: Shirt },
      { label: 'Retoucherie', slug: 'retoucherie', icon: Scissors },
    ],
  },
];

// ======================================================
// URL DES FAMILLES
// ======================================================

const CATEGORY_ROUTES: Record<string, string> = {
  restauration: '/solutions-restauration',
  retail: '/Shop',
  'beaute-bien-etre': '/Ebel',
  pressing: '/Gesticlean',
};

// URL de la famille
const getCategoryUrl = (categoryKey: string): string => {
  return CATEGORY_ROUTES[categoryKey] || '/';
};

// Toutes les sous-familles utilisent le lien de leur famille
const getSubCategoryUrl = (categoryKey: string, _slug: string): string => {
  return getCategoryUrl(categoryKey);
};

// ======================================================
// PRODUITS
// (adapte les href aux routes réelles de ton site)
// ======================================================

const PRODUCTS = [
  {
    label: 'Caisses tactiles',
    description: 'Solutions d’encaissement fiables et adaptées à tous les métiers.',
    href: '/caisse',
    icon: Calculator,
  },
  {
    label: 'Bornes de commande',
    description: 'Des bornes interactives pour simplifier le parcours client.',
    href: '/Born',
    icon: Monitor,
  },
  {
    label: 'Écrans cuisine KDS',
    description: 'Organisez et suivez la préparation en temps réel.',
    href: '/kds',
    icon: ConciergeBell,
  },
  {
    label: 'PAD de prise de commande',
    description: 'Prenez les commandes directement en salle.',
    href: '/Pda',
    icon: Hand,
  },
  {
    label: 'Monnayeur',
    description: 'Encaissement automatique des pièces et billets.',
    href: '/Monnayeur',
    icon: Coins,
  },
  {
    label: 'Imprimantes de balisage',
    description: 'Étiquettes et codes-barres rapides et fiables.',
    href: '/zebra',
    icon: Printer,
  },
  {
    label: 'Balances connectées',
    description: 'Pesez, vendez et gérez vos articles simplement.',
    href: '/balance',
    icon: Scale,
  },
  {
    label: 'Terminaux de saisie',
    description: 'Inventaires et gestion des stocks en mobilité.',
    href: '/stock',
    icon: Barcode,
  },
];

// ======================================================
// HEADER
// ======================================================

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pendingHash, setPendingHash] = useState('');

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileCommerceOpen, setMobileCommerceOpen] = useState(false);
  const [activeMobileCategory, setActiveMobileCategory] = useState<string | null>(null);

  const navRef = useRef<HTMLElement>(null);

  const location = useLocation();
  const navigate = useNavigate();

  // ======================================================
  // SCROLL VERS UN HASH (#Devmesure, #contact, ...)
  // ======================================================

  const scrollToHash = useCallback((rawHash: string): boolean => {
    const id = decodeURIComponent(rawHash.replace(/^#/, ''));
    if (!id) return false;

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
      return true;
    }

    return false;
  }, []);

  // ======================================================
  // FERMER LE DROPDOWN EN CLIQUANT À L'EXTÉRIEUR
  // ======================================================

  useEffect(() => {
    const handleClickOutside = (event: globalThis.MouseEvent) => {
      if (
        navRef.current &&
        !navRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
        setProductsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setProductsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  // ======================================================
  // DÉTECTION DU SCROLL
  // ======================================================

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);

    onScroll();

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // ======================================================
  // BLOQUER LE SCROLL DU BODY SUR MOBILE
  // ======================================================

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  // ======================================================
  // GÉRER LES ANCRES APRÈS NAVIGATION VERS '/'
  // ======================================================

  useEffect(() => {
    if (!pendingHash || location.pathname !== '/') return;

    const hash = pendingHash;
    let attempts = 0;
    let intervalId: number | undefined;

    const tryScroll = () => {
      attempts += 1;
      if (scrollToHash(hash) || attempts >= 15) {
        setPendingHash('');
        if (intervalId) {
          window.clearInterval(intervalId);
        }
      }
    };

    const startTimer = window.setTimeout(() => {
      tryScroll();
      if (attempts < 15) {
        intervalId = window.setInterval(tryScroll, 100);
      }
    }, 80);

    return () => {
      window.clearTimeout(startTimer);
      if (intervalId) {
        window.clearInterval(intervalId);
      }
    };
  }, [location.pathname, pendingHash, scrollToHash]);

  // ======================================================
  // NAVIGATION GÉNÉRALE
  // ======================================================

  const handleNavigation = useCallback(
    (href: string) => {
      setMobileOpen(false);
      setDropdownOpen(false);
      setProductsOpen(false);

      // Liens externes
      if (/^https?:\/\//i.test(href)) {
        window.location.href = href;
        return;
      }

      // Navigation vers les pages internes
      if (href.startsWith('/')) {
        setPendingHash('');

        if (href.includes('#')) {
          const [path, hash] = href.split('#');

          if (path === '' || path === '/') {
            if (location.pathname === '/') {
              const found = scrollToHash(hash);
              if (!found) {
                setPendingHash(`#${hash}`);
              }
            } else {
              setPendingHash(`#${hash}`);
              navigate('/');
            }

            return;
          }

          navigate(href);
          return;
        }

        navigate(href);
        return;
      }

      navigate(href);
    },
    [location.pathname, navigate, scrollToHash]
  );

  // ======================================================
  // NAVIGATION DU LOGO
  // ======================================================

  const handleLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();

    setMobileOpen(false);
    setDropdownOpen(false);
    setProductsOpen(false);
    setPendingHash('');

    if (location.pathname !== '/') {
      navigate('/');
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  };

  // ======================================================
  // LIENS AVEC DROPDOWN
  // ======================================================

  const linksWithDropdown = [
    'Commerce',
    'Type de Commerce',
    'Produit',
    'Développement',
  ];

  // ======================================================
  // RENDER
  // ======================================================

  return (
    <>
      {/* ================================================== */}
      {/* HEADER DESKTOP */}
      {/* ================================================== */}

      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.5,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-gray-200 bg-white/95 shadow-sm backdrop-blur-xl'
            : 'border-b border-transparent bg-white'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
          <div className="flex items-center gap-10">
            {/* LOGO */}

            <Link
              to="/"
              onClick={handleLogoClick}
              aria-label="Accueil PC MAROC"
              className="flex items-center gap-2"
            >
              <Logo />
            </Link>

            {/* NAVIGATION DESKTOP */}

            <nav ref={navRef} className="hidden items-center gap-8 lg:flex">
              {NAV_LINKS.map((link) => {
                if (
                  link.label === 'Accueil' ||
                  link.label === 'Contact'
                ) {
                  return null;
                }

                const isCommerce =
                  link.label === 'Commerce' ||
                  link.label === 'Type de Commerce';

                const hasDropdown = linksWithDropdown.includes(link.label);

                const isProducts =
                  link.label === 'Produit' || link.label === 'Produits';

                if (isProducts) {
                  return (
                    <div key={link.href} className="relative">
                      <button
                        onClick={() => {
                          setDropdownOpen(false);
                          setProductsOpen(!productsOpen);
                        }}
                        aria-expanded={productsOpen}
                        className="group flex items-center gap-2 py-3 text-sm font-semibold text-gray-900 transition-colors hover:text-[#f96302]"
                      >
                        Produits

                        <ChevronDown
                          className={`h-4 w-4 text-gray-500 transition-transform duration-200 ${
                            productsOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {productsOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 12, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 12, scale: 0.98 }}
                            transition={{ duration: 0.2 }}
                            className="absolute -left-10 top-full mt-3 w-[700px] rounded-3xl border border-gray-100 bg-white p-6 shadow-2xl shadow-black/10"
                          >
                            <div className="grid grid-cols-2 gap-2">
                              {PRODUCTS.map((product) => {
                                const ProductIcon = product.icon;

                                return (
                                  <a
                                    key={product.href}
                                    href={product.href}
                                    onClick={(e) => {
                                      e.preventDefault();
                                      handleNavigation(product.href);
                                    }}
                                    className="group flex items-start gap-3 rounded-2xl p-3 transition-all hover:bg-orange-50"
                                  >
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 transition-all group-hover:bg-[#f96302]">
                                      <ProductIcon className="h-5 w-5 text-[#f96302] group-hover:text-white" />
                                    </span>

                                    <span className="min-w-0">
                                      <span className="block text-sm font-bold text-gray-900 transition-colors group-hover:text-[#f96302]">
                                        {product.label}
                                      </span>
                                      <span className="mt-0.5 block text-xs leading-snug text-gray-500">
                                        {product.description}
                                      </span>
                                    </span>
                                  </a>
                                );
                              })}
                            </div>

                            <div className="mt-5 flex items-center justify-between rounded-2xl bg-gradient-to-r from-orange-50 to-white px-5 py-4">
                              <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm">
                                  <Package className="h-5 w-5 text-[#f96302]" />
                                </div>

                                <div>
                                  <p className="text-sm font-bold text-gray-900">
                                    PC MAROC
                                  </p>
                                  <p className="text-xs text-gray-500">
                                    Une gamme complète pour digitaliser votre activité
                                  </p>
                                </div>
                              </div>

                              <button
                                onClick={() => handleNavigation('/#contact')}
                                className="rounded-xl bg-[#f96302] px-4 py-2.5 text-xs font-bold text-white transition-all hover:bg-orange-600"
                              >
                                Contacter nous
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                if (isCommerce) {
                  return (
                    <div
                      key={link.href}
                      className="relative"
                    >
                      <button
                        onClick={() => {
                          setProductsOpen(false);
                          setDropdownOpen(!dropdownOpen);
                        }}
                        aria-expanded={dropdownOpen}
                        className="group flex items-center gap-2 py-3 text-sm font-semibold text-gray-900 transition-colors hover:text-[#f96302]"
                      >
                        Type de Commerce

                        <ChevronDown
                          className={`h-4 w-4 text-gray-500 transition-transform duration-200 ${
                            dropdownOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {/* MEGA MENU */}

                      <AnimatePresence>
                        {dropdownOpen && (
                          <motion.div
                            initial={{
                              opacity: 0,
                              y: 12,
                              scale: 0.98,
                            }}
                            animate={{
                              opacity: 1,
                              y: 0,
                              scale: 1,
                            }}
                            exit={{
                              opacity: 0,
                              y: 12,
                              scale: 0.98,
                            }}
                            transition={{ duration: 0.2 }}
                            className="absolute -left-20 top-full mt-3 w-[880px] rounded-3xl border border-gray-100 bg-white p-7 shadow-2xl shadow-black/10"
                          >
                            <div className="grid grid-cols-4 gap-6">
                              {COMMERCE_CATEGORIES.map((cat) => {
                                const IconComp = cat.icon;

                                return (
                                  <div
                                    key={cat.title}
                                    className="flex flex-col gap-4"
                                  >
                                    {/* TITRE CLIQUABLE DE LA FAMILLE */}

                                    <a
                                      href={getCategoryUrl(cat.categoryKey)}
                                      onClick={(e) => {
                                        e.preventDefault();
                                        handleNavigation(
                                          getCategoryUrl(cat.categoryKey)
                                        );
                                      }}
                                      className="group flex items-center gap-2.5 border-b border-gray-100 pb-3 text-[#f96302] transition-all hover:border-orange-300"
                                    >
                                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 transition-all group-hover:bg-[#f96302]">
                                        <IconComp className="h-4 w-4 text-[#f96302] group-hover:text-white" />
                                      </span>

                                      <span className="text-xs font-extrabold uppercase tracking-wider text-gray-900 transition-colors group-hover:text-[#f96302]">
                                        {cat.title}
                                      </span>
                                    </a>

                                    {/* SOUS-CATÉGORIES */}

                                    <div className="flex flex-col gap-1">
                                      {cat.items.map((item) => {
                                        const ItemIcon = item.icon;

                                        const url = getSubCategoryUrl(
                                          cat.categoryKey,
                                          item.slug
                                        );

                                        return (
                                          <a
                                            key={item.slug}
                                            href={url}
                                            onClick={(e) => {
                                              e.preventDefault();
                                              handleNavigation(url);
                                            }}
                                            className="group flex items-center gap-2.5 rounded-xl px-2 py-2 text-xs font-medium text-gray-600 transition-all hover:translate-x-1 hover:bg-orange-50 hover:text-[#f96302]"
                                          >
                                            <ItemIcon className="h-4 w-4 shrink-0 text-gray-400 transition-colors group-hover:text-[#f96302]" />
                                            <span>{item.label}</span>
                                          </a>
                                        );
                                      })}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>

                            {/* FOOTER MEGA MENU */}

                            <div className="mt-6 flex items-center justify-between rounded-2xl bg-gradient-to-r from-orange-50 to-white px-5 py-4">
                              <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm">
                                  <Sparkles className="h-5 w-5 text-[#f96302]" />
                                </div>

                                <div>
                                  <p className="text-sm font-bold text-gray-900">
                                    PC MAROC
                                  </p>
                                  <p className="text-xs text-gray-500">
                                    Des solutions adaptées à chaque métier
                                  </p>
                                </div>
                              </div>

                              <button
                                onClick={() =>
                                  handleNavigation('/#contact')
                                }
                                className="rounded-xl bg-[#f96302] px-4 py-2.5 text-xs font-bold text-white transition-all hover:bg-orange-600"
                              >
                                Contacter nous
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(event) => {
                      event.preventDefault();
                      handleNavigation(link.href);
                    }}
                    className="flex items-center gap-1.5 text-sm font-semibold text-gray-900 transition-colors hover:text-[#f96302]"
                  >
                    {link.label}

                    {hasDropdown && (
                      <ChevronDown className="h-4 w-4 text-gray-500" />
                    )}
                  </a>
                );
              })}
            </nav>
          </div>

          {/* BOUTON DEMO DESKTOP */}

          <div className="hidden items-center gap-6 lg:flex">
            <a
              href="/#contact"
              onClick={(event) => {
                event.preventDefault();
                handleNavigation('/#contact');
              }}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#ff8c00] via-[#f96302] to-[#e05500] px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_-5px_rgba(249,99,2,0.4)] transition-all hover:scale-[1.02] hover:shadow-[0_15px_30px_-5px_rgba(249,99,2,0.6)] active:scale-[0.98]"
            >
              <Calendar className="h-4 w-4" />
              Contacter nous
            </a>
          </div>

          {/* BOUTON MOBILE */}

          <button
            onClick={() => setMobileOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-700 transition-colors hover:bg-orange-50 hover:text-[#f96302] lg:hidden"
            aria-label="Ouvrir le menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </motion.header>

      {/* ================================================== */}
      {/* MENU MOBILE */}
      {/* ================================================== */}

      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* OVERLAY */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-black/30 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />

            {/* PANNEAU MOBILE */}

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{
                type: 'spring',
                damping: 30,
                stiffness: 300,
              }}
              className="fixed right-0 top-0 z-[70] flex h-full w-[85%] max-w-sm flex-col border-l border-gray-200 bg-white lg:hidden"
            >
              {/* HEADER MOBILE */}

              <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5">
                <Link
                  to="/"
                  onClick={handleLogoClick}
                  aria-label="Accueil PC MAROC"
                >
                  <Logo />
                </Link>

                <button
                  onClick={() => setMobileOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-gray-700 transition-colors hover:bg-orange-50 hover:text-[#f96302]"
                  aria-label="Fermer le menu"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* NAVIGATION MOBILE */}

              <nav className="flex flex-1 flex-col gap-2 overflow-y-auto px-6 py-6">
                {NAV_LINKS.map((link) => {
                  const isCommerce =
                    link.label === 'Commerce' ||
                    link.label === 'Type de Commerce';

                  const isProducts =
                    link.label === 'Produit' || link.label === 'Produits';

                  if (isProducts) {
                    return (
                      <div key={link.href} className="flex flex-col">
                        <button
                          onClick={() =>
                            setMobileProductsOpen(!mobileProductsOpen)
                          }
                          aria-expanded={mobileProductsOpen}
                          className="flex items-center justify-between rounded-xl px-3 py-3 text-base font-bold text-gray-900 transition-colors hover:bg-orange-50 hover:text-[#f96302]"
                        >
                          <span className="flex items-center gap-3">
                            <Package className="h-5 w-5 text-[#f96302]" />
                            Produits
                          </span>

                          <ChevronDown
                            className={`h-4 w-4 text-gray-400 transition-transform ${
                              mobileProductsOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        <AnimatePresence>
                          {mobileProductsOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                              className="my-2 overflow-hidden pl-2"
                            >
                              <div className="flex flex-col gap-1 rounded-xl border border-gray-100 bg-gray-50/70 p-2">
                                {PRODUCTS.map((product) => {
                                  const ProductIcon = product.icon;

                                  return (
                                    <button
                                      key={product.href}
                                      onClick={() => handleNavigation(product.href)}
                                      className="flex items-center gap-3 rounded-lg px-2 py-2.5 text-left text-sm font-medium text-gray-700 transition-all hover:bg-orange-50 hover:text-[#f96302]"
                                    >
                                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-[#f96302]">
                                        <ProductIcon className="h-4 w-4" />
                                      </span>
                                      {product.label}
                                    </button>
                                  );
                                })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  if (isCommerce) {
                    return (
                      <div
                        key={link.href}
                        className="flex flex-col"
                      >
                        <button
                          onClick={() =>
                            setMobileCommerceOpen(!mobileCommerceOpen)
                          }
                          className="flex items-center justify-between rounded-xl px-3 py-3 text-base font-bold text-gray-900 transition-colors hover:bg-orange-50 hover:text-[#f96302]"
                        >
                          <span className="flex items-center gap-3">
                            <ShoppingBag className="h-5 w-5 text-[#f96302]" />
                            Type de Commerce
                          </span>

                          <ChevronDown
                            className={`h-4 w-4 text-gray-400 transition-transform ${
                              mobileCommerceOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        {/* FAMILLES */}

                        <AnimatePresence>
                          {mobileCommerceOpen && (
                            <motion.div
                              initial={{
                                height: 0,
                                opacity: 0,
                              }}
                              animate={{
                                height: 'auto',
                                opacity: 1,
                              }}
                              exit={{
                                height: 0,
                                opacity: 0,
                              }}
                              transition={{ duration: 0.25 }}
                              className="my-2 flex flex-col gap-2 overflow-hidden pl-2"
                            >
                              {COMMERCE_CATEGORIES.map((cat) => {
                                const IconComp = cat.icon;

                                const isCatOpen =
                                  activeMobileCategory === cat.title;

                                return (
                                  <div
                                    key={cat.title}
                                    className="flex flex-col rounded-xl border border-gray-100 bg-gray-50/70 px-3 py-2"
                                  >
                                    {/* NOM FAMILLE + FLÈCHE */}

                                    <div className="flex items-center justify-between gap-2">
                                      <button
                                        onClick={() =>
                                          handleNavigation(
                                            getCategoryUrl(cat.categoryKey)
                                          )
                                        }
                                        className="flex flex-1 items-center gap-3 py-2 text-left text-sm font-bold text-gray-800 transition-colors hover:text-[#f96302]"
                                      >
                                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-[#f96302]">
                                          <IconComp className="h-4 w-4" />
                                        </span>

                                        {cat.title}
                                      </button>

                                      <button
                                        onClick={() =>
                                          setActiveMobileCategory(
                                            isCatOpen ? null : cat.title
                                          )
                                        }
                                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-orange-100 hover:text-[#f96302]"
                                        aria-label={`Afficher les sous-catégories ${cat.title}`}
                                        aria-expanded={isCatOpen}
                                      >
                                        <ChevronDown
                                          className={`h-4 w-4 transition-transform ${
                                            isCatOpen ? 'rotate-180' : ''
                                          }`}
                                        />
                                      </button>
                                    </div>

                                    {/* SOUS-CATÉGORIES */}

                                    <AnimatePresence>
                                      {isCatOpen && (
                                        <motion.div
                                          initial={{
                                            height: 0,
                                            opacity: 0,
                                          }}
                                          animate={{
                                            height: 'auto',
                                            opacity: 1,
                                          }}
                                          exit={{
                                            height: 0,
                                            opacity: 0,
                                          }}
                                          transition={{ duration: 0.2 }}
                                          className="overflow-hidden"
                                        >
                                          <div className="mb-2 ml-4 flex flex-col gap-1 border-l-2 border-orange-200 pl-3">
                                            {cat.items.map((item) => {
                                              const ItemIcon = item.icon;

                                              const url = getSubCategoryUrl(
                                                cat.categoryKey,
                                                item.slug
                                              );

                                              return (
                                                <button
                                                  key={item.slug}
                                                  onClick={() =>
                                                    handleNavigation(url)
                                                  }
                                                  className="flex items-center gap-3 rounded-lg px-2 py-2.5 text-left text-xs font-medium text-gray-600 transition-all hover:bg-orange-50 hover:text-[#f96302]"
                                                >
                                                  <ItemIcon className="h-4 w-4 shrink-0 text-gray-400" />
                                                  {item.label}
                                                </button>
                                              );
                                            })}
                                          </div>
                                        </motion.div>
                                      )}
                                    </AnimatePresence>
                                  </div>
                                );
                              })}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(event) => {
                        event.preventDefault();
                        handleNavigation(link.href);
                      }}
                      className="flex items-center justify-between rounded-xl px-3 py-3 text-base font-medium text-gray-900 transition-colors hover:bg-orange-50 hover:text-[#f96302]"
                    >
                      {link.label}
                    </a>
                  );
                })}
              </nav>

              {/* BOUTON DEMO MOBILE */}

              <div className="border-t border-gray-200 p-6">
                <a
                  href="/#contact"
                  onClick={(event) => {
                    event.preventDefault();
                    handleNavigation('/#contact');
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#ff8c00] via-[#f96302] to-[#e05500] px-5 py-4 text-base font-bold text-white shadow-[0_10px_25px_-5px_rgba(249,99,2,0.4)] transition-all hover:shadow-[0_15px_30px_-5px_rgba(249,99,2,0.6)]"
                >
                  <Calendar className="h-5 w-5" />
                  Contacter nous
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ================================================== */}
      {/* BOUTON WHATSAPP FLOTTANT */}
      {/* ================================================== */}

      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter PC MAROC sur WhatsApp"
        title="Contactez-nous sur WhatsApp"
        className="group fixed bottom-5 right-5 z-[80] flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-green-900/20 transition-all duration-300 hover:scale-110 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 sm:bottom-6 sm:right-6"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-7 w-7 transition-transform duration-300 group-hover:scale-110"
        >
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.758.457 3.477 1.328 4.992L2 22l5.188-1.359c1.461.797 3.109 1.219 4.844 1.219 5.516 0 9.969-4.453 9.969-9.969 0-2.664-1.039-5.172-2.922-7.055C17.203 3.039 14.695 2 12.031 2zm0 18.219c-1.547 0-3.063-.414-4.391-1.203l-.313-.188-3.078.813.82-3-.203-.328c-.867-1.375-1.328-2.969-1.328-4.609 0-4.578 3.719-8.297 8.297-8.297 2.219 0 4.305.867 5.875 2.438 1.563 1.563 2.43 3.648 2.43 5.867 0 4.578-3.719 8.273-8.273 8.273zm4.547-6.219c-.25-.125-1.477-.727-1.703-.813-.227-.086-.391-.125-.555.125-.164.25-.641.813-.789.977-.141.164-.289.188-.539.063-.25-.125-1.055-.391-2.008-1.242-.742-.664-1.242-1.484-1.391-1.734-.141-.25-.016-.383.109-.508.117-.117.25-.289.375-.438.125-.141.164-.25.25-.414.086-.164.047-.313-.016-.438-.063-.125-.555-1.336-.758-1.828-.203-.484-.406-.414-.555-.422-.141-.008-.313-.008-.477-.008s-.438.063-.664.313c-.227.25-.867.844-.867 2.063s.891 2.391 1.016 2.555c.125.164 1.75 2.672 4.242 3.75.594.258 1.055.406 1.414.523.594.188 1.133.164 1.563.102.477-.07 1.477-.602 1.68-1.188.211-.586.211-1.086.148-1.188-.063-.102-.227-.164-.477-.289z" />
        </svg>
      </a>
    </>
  );
}