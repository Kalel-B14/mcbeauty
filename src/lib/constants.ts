export const SITE = {
  name: "mc Beauty",
  legalName: "MC Beauty",
  tagline: "Révélez votre beauté",
  description:
    "Institut de beauté à Sallaumines — ongles, extensions de cils et maquillage pour vos événements. Un espace cosy, cocooning et girly par Cathia.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "mcbeauty.gestion@gmail.com",
  address: "11 Rue Henri Vanoff",
  city: "62430 Sallaumines",
  owner: "Cathia",
} as const;

export const LINKS = {
  planity:
    process.env.NEXT_PUBLIC_PLANITY_URL ??
    "https://www.planity.com/mc-beauty-62430-sallaumines",
  facebook:
    process.env.NEXT_PUBLIC_FACEBOOK_URL ??
    "https://www.facebook.com/people/Mc-beauty/100093221709085/",
  instagram:
    process.env.NEXT_PUBLIC_INSTAGRAM_URL ??
    "https://www.instagram.com/mc_beauty62",
  google:
    process.env.NEXT_PUBLIC_GOOGLE_URL ??
    "https://share.google/6MNfh6Vf9y1MDf8fo",
  email: `mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "mcbeauty.gestion@gmail.com"}`,
  maps: "https://www.google.com/maps/search/?api=1&query=MC+Beauty+11+Rue+Henri+Vanoff+62430+Sallaumines",
} as const;

export const TOP_BAR = {
  text: "Réservez en ligne 24h/24 sur Planity — confirmation immédiate",
  href: LINKS.planity,
} as const;

export const NAV_LINKS = [
  { href: "#visite", label: "Expérience" },
  { href: "#prestations", label: "Prestations" },
  { href: "#galerie", label: "Galerie" },
  { href: "#avis", label: "Avis" },
  { href: "#contact", label: "Contact" },
] as const;

/** Items du popup Prestations */
export const PRESTATION_LINKS = [
  { href: "#prestations", label: "Ongles mains" },
  { href: "#prestations", label: "Ongles pieds" },
  { href: "#prestations", label: "Cils" },
  { href: "#prestations", label: "Réhaussement" },
  { href: "#prestations", label: "Volume" },
  { href: "#prestations", label: "Maquillage" },
  { href: "#galerie", label: "Nail Art" },
] as const;

/** Liens secondaires hors prestations */
export const SECONDARY_LINKS = [
  { href: "#visite", label: "Expérience" },
  { href: "#galerie", label: "Galerie" },
  { href: "#avis", label: "Avis" },
  { href: "#contact", label: "Contact" },
] as const;

/** Visite virtuelle — photos réelles Planity / Facebook */
export const TOUR_FRAMES = [
  {
    src: "/images/tour/01-accueil.jpg",
    alt: "Institut mc Beauty à Sallaumines — néon et espace soin",
    caption: "Bienvenue",
  },
  {
    src: "/images/tour/02-espace.jpg",
    alt: "Espace de soin cosy mc Beauty",
    caption: "L'espace",
  },
  {
    src: "/images/tour/03-ongles.jpg",
    alt: "Réalisation ongles mc Beauty",
    caption: "Les ongles",
  },
  {
    src: "/images/tour/04-cils.jpg",
    alt: "Extensions de cils mc Beauty",
    caption: "Les cils",
  },
  {
    src: "/images/tour/05-maquillage.jpg",
    alt: "Nail art et mise en beauté mc Beauty",
    caption: "Le détail",
  },
  {
    src: "/images/tour/06-vue-globale.jpg",
    alt: "Vue globale de l'institut mc Beauty avec néon",
    caption: "mc Beauty",
    isClimax: true,
  },
] as const;

export const GALLERY_IMAGES = [
  { src: "/images/gallery/01.jpg", alt: "French & feuille d'or — mc Beauty" },
  { src: "/images/gallery/02.jpg", alt: "Nail art citron — mc Beauty" },
  { src: "/images/gallery/03.jpg", alt: "Nail art cerises — mc Beauty" },
  { src: "/images/gallery/04.jpg", alt: "Nail art orange — mc Beauty" },
  { src: "/images/gallery/05.jpg", alt: "Nail art palmiers — mc Beauty" },
  { src: "/images/gallery/06.jpg", alt: "French classique — mc Beauty" },
  { src: "/images/gallery/07.jpg", alt: "Rouge cerise — mc Beauty" },
  { src: "/images/gallery/08.jpg", alt: "Nail art noir & or — mc Beauty" },
  { src: "/images/gallery/09.jpg", alt: "Nail art miel & abeille — mc Beauty" },
  { src: "/images/gallery/10.jpg", alt: "Extensions de cils — mc Beauty" },
] as const;
