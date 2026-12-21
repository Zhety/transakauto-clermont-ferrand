/**
 * Coordonnées et informations légales de l'agence.
 * Données société vérifiées au registre national des entreprises (SIRET
 * 930 899 000 00010). L'adresse est celle du siège social, qui est aussi
 * celle de l'agence.
 */
export const SITE = {
  name: 'Transakauto Clermont-Fd',
  legalName: 'AP AUTOMOBILE (SAS)',
  tagline: "Agence d'intermédiation automobile à Clermont-Ferrand",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://transakautoclermontferrand.com',

  phone: '+33 6 76 42 76 03',
  phoneDisplay: '06 76 42 76 03',
  email: 'clermont-ferrandsud@transakauto.com',

  address: {
    street: '8 avenue Jean Curabet',
    postalCode: '63170',
    city: 'Aubière',
    country: 'France',
  },

  /** Coordonnées GPS de l'adresse (Base Adresse Nationale). */
  geo: { latitude: 45.751421, longitude: 3.116047 },

  hours: 'Du lundi au samedi, 10h - 19h',

  /**
   * Pages qui présentent l'agence ailleurs sur le web (données structurées
   * `sameAs`). Y ajouter l'URL de la fiche Google Business Profile et de la
   * page Facebook dès qu'elles existent.
   */
  profiles: ['https://annonces.transakauto.com/concessionnaire-voiture-occasion/agence-clermont-ferrand-sud'],

  /** Voitures en vente à l'agence : nos annonces (recopiées depuis la page agence du réseau). */
  stockUrl: 'https://annonces.transakautoclermontferrand.com',

  // Mentions légales
  siret: 'SIRET 930 899 000 00010',
  rcs: 'RCS Clermont-Ferrand 930 899 000',
  vat: 'TVA intracommunautaire FR82 930 899 000',
  capital: 'Capital social de 1 000 €',
  director: 'Audrey Quiclet',
  hosting: 'Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA',

  /** Zone d'intervention : les communes par département. */
  areaGroups: [
    {
      label: 'Puy-de-Dôme (63)',
      towns: ['Clermont-Ferrand', 'Aubière', "Cournon-d'Auvergne", 'Chamalières', 'Beaumont', 'Lempdes', 'Pont-du-Château', 'Riom', 'Issoire', 'Thiers'],
    },
  ],
} as const

/** Toutes les communes de la zone, puis le département : données structurées `areaServed`, pied de page. */
export const SITE_AREAS: readonly string[] = [...SITE.areaGroups.flatMap((group) => group.towns), 'tout le Puy-de-Dôme (63)']

export const NAV = [
  { href: SITE.stockUrl, label: 'Voitures en vente' },
  { href: '/#services', label: 'Nos services' },
  { href: '/#process', label: 'Comment ça marche' },
  { href: '/#faq', label: 'FAQ' },
] as const
