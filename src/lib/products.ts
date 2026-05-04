import shredImg from "@/assets/product-shredded.jpg";
import ampImg from "@/assets/product-amp.jpg";
import heliosImg from "@/assets/product-helios.jpg";
import pumpImg from "@/assets/product-pump.jpg";
import bufferImg from "@/assets/product-buffer.jpg";
import claImg from "@/assets/product-cla.jpg";
import iceImg from "@/assets/product-ice.jpg";
import monsterImg from "@/assets/product-monster.jpg";

export type Accent = "shred" | "fat" | "energy" | "pump" | "ice";

export type Product = {
  slug: string;
  name: string;
  tagline: { en: string; fr: string };
  category: { en: string; fr: string };
  price: number; // CAD
  accent: Accent;
  image: string;
  bestseller?: boolean;
  badge?: { en: string; fr: string };
  benefits: { en: string[]; fr: string[] };
  ingredients: { en: string; fr: string };
  usage: { en: string; fr: string };
  description: { en: string; fr: string };
};

export const products: Product[] = [
  {
    slug: "maximum-shredded-l-carnitine",
    name: "Maximum Shredded L-Carnitine",
    tagline: {
      en: "Engineered for definition and lean conditioning.",
      fr: "Conçu pour la définition et la condition sèche.",
    },
    category: { en: "Shredded", fr: "Sec" },
    price: 129,
    accent: "shred",
    image: shredImg,
    bestseller: true,
    badge: { en: "Bestseller", fr: "Best-seller" },
    benefits: {
      en: ["Supports fat metabolism", "Lean conditioning", "Improved endurance"],
      fr: ["Soutient le métabolisme des graisses", "Condition sèche", "Endurance améliorée"],
    },
    ingredients: {
      en: "L-Carnitine 600 mg/ml. 20 ml.",
      fr: "L-Carnitine 600 mg/ml. 20 ml.",
    },
    usage: {
      en: "Use as part of a structured training and nutrition program. Follow the guidance on the box.",
      fr: "À utiliser dans un programme structuré d'entraînement et de nutrition. Suivez les indications de la boîte.",
    },
    description: {
      en: "Premium L-Carnitine formulation built for athletes chasing definition and a leaner physique.",
      fr: "Formulation premium de L-Carnitine pensée pour les athlètes en quête de définition et d'un physique plus sec.",
    },
  },
  {
    slug: "cla-carnitine",
    name: "CLA + Carnitine — Extreme Fatloss",
    tagline: {
      en: "Dual-action fat dissolver. Explosive strength.",
      fr: "Dissolvant de graisse à double action. Force explosive.",
    },
    category: { en: "Fat Loss", fr: "Perte de gras" },
    price: 159,
    accent: "shred",
    image: claImg,
    bestseller: true,
    badge: { en: "Bestseller", fr: "Best-seller" },
    benefits: {
      en: ["Fat transport + energy production", "Long-chain fatty acid transport", "Reduced body fat over time"],
      fr: ["Transport des graisses + énergie", "Transport des acides gras à longue chaîne", "Réduction de la masse grasse"],
    },
    ingredients: {
      en: "CLA (Conjugated Linoleic Acid) 500 mg/ml, L-Carnitine 600 mg/ml. 20 ml — 1100 mg/ml total.",
      fr: "CLA (acide linoléique conjugué) 500 mg/ml, L-Carnitine 600 mg/ml. 20 ml — 1100 mg/ml au total.",
    },
    usage: {
      en: "Use as part of a structured cut. Follow the guidance on the box.",
      fr: "À utiliser dans une phase de sèche structurée. Suivez les indications de la boîte.",
    },
    description: {
      en: "CLA + Carnitine pairs two of the most studied fat-loss inputs into one premium formulation.",
      fr: "CLA + Carnitine combine deux des actifs les plus étudiés en perte de gras dans une formulation premium.",
    },
  },
  {
    slug: "amp-adenosine-monophosphate",
    name: "AMP (Adenosine Monophosphate)",
    tagline: {
      en: "Increased peak power. Enhanced endurance.",
      fr: "Puissance maximale. Endurance accrue.",
    },
    category: { en: "Energy", fr: "Énergie" },
    price: 135,
    accent: "energy",
    image: ampImg,
    benefits: {
      en: ["Cellular energy support", "Vasodilator effect", "Enhanced endurance"],
      fr: ["Soutien énergétique cellulaire", "Effet vasodilatateur", "Endurance améliorée"],
    },
    ingredients: {
      en: "Adenosine-5-monophosphate 200 mg, blend of CoQ10, Paradoxine®, L-Arginine. 20 ml — 200 mg/ml.",
      fr: "Adénosine-5-monophosphate 200 mg, mélange de CoQ10, Paradoxine®, L-Arginine. 20 ml — 200 mg/ml.",
    },
    usage: {
      en: "Pair with structured training. Follow the guidance on the box.",
      fr: "À associer à un entraînement structuré. Suivez les indications de la boîte.",
    },
    description: {
      en: "A potent natural vasodilator that supports blood circulation, peak power, and recovery.",
      fr: "Un vasodilatateur naturel puissant qui soutient la circulation, la puissance et la récupération.",
    },
  },
  {
    slug: "fat-blast-extreme-helios",
    name: "Fat X Blast Extreme — Helios",
    tagline: {
      en: "Ultimate fat loss formula. Platinum series.",
      fr: "Formule ultime de perte de gras. Série Platinum.",
    },
    category: { en: "Fat Loss", fr: "Perte de gras" },
    price: 149,
    accent: "fat",
    image: heliosImg,
    badge: { en: "Limited Stock", fr: "Stock limité" },
    benefits: {
      en: ["Thermogenic support", "Targets stubborn fat areas", "Lean physique"],
      fr: ["Soutien thermogénique", "Cible les zones de gras tenaces", "Physique sec"],
    },
    ingredients: {
      en: "40 mcg Clenbuterol HCl, 6 mg Yohimbine HCl per ml. 20 ml blend.",
      fr: "40 mcg Clenbuterol HCl, 6 mg Yohimbine HCl par ml. 20 ml mélange.",
    },
    usage: {
      en: "Use as part of a structured cut. Follow the guidance on the box.",
      fr: "À utiliser dans une phase de sèche structurée. Suivez les indications de la boîte.",
    },
    description: {
      en: "Helios is engineered for athletes pushing into peak conditioning phases.",
      fr: "Helios est conçu pour les athlètes en phase de conditionnement maximal.",
    },
  },
  {
    slug: "super-pump-450",
    name: "Super Pump 450 — Maximum Pump",
    tagline: {
      en: "Ultimate pump formula. Platinum series.",
      fr: "Formule ultime de pump. Série Platinum.",
    },
    category: { en: "Pump", fr: "Pump" },
    price: 139,
    accent: "pump",
    image: pumpImg,
    bestseller: true,
    badge: { en: "Bestseller", fr: "Best-seller" },
    benefits: {
      en: ["Massive muscle pumps", "Improved nutrient and oxygen delivery", "Enhanced vascularity"],
      fr: ["Pumps musculaires massifs", "Meilleure oxygénation des muscles", "Vascularité accrue"],
    },
    ingredients: {
      en: "L-Arginine 100 mg/ml, L-Ornithine 100 mg/ml, L-Citrulline 100 mg/ml, Lysine 100 mg/ml, Glycine 50 mg/ml. 20 ml — 450 mg/ml.",
      fr: "L-Arginine 100 mg/ml, L-Ornithine 100 mg/ml, L-Citrulline 100 mg/ml, Lysine 100 mg/ml, Glycine 50 mg/ml. 20 ml — 450 mg/ml.",
    },
    usage: {
      en: "Use 30 minutes before intense workouts. Follow the guidance on the box.",
      fr: "À utiliser 30 minutes avant les séances intenses. Suivez les indications de la boîte.",
    },
    description: {
      en: "L-Arginine and L-Citrulline act as nitric oxide precursors for massive muscle pumps and vascularity.",
      fr: "L-Arginine et L-Citrulline agissent comme précurseurs de NO pour des pumps massifs et de la vascularité.",
    },
  },
  {
    slug: "ice-explosion-injection",
    name: "Ice Explosion Injection",
    tagline: {
      en: "Extreme energy & recovery formula.",
      fr: "Formule extrême d'énergie et de récupération.",
    },
    category: { en: "Energy", fr: "Énergie" },
    price: 169,
    accent: "ice",
    image: iceImg,
    bestseller: true,
    badge: { en: "Bestseller", fr: "Best-seller" },
    benefits: {
      en: ["ATP re-synthesis for explosive power", "Cardiovascular efficiency", "Intracellular hyper-hydration", "Neural clarity, no crash"],
      fr: ["Re-synthèse ATP pour puissance explosive", "Efficacité cardiovasculaire", "Hyper-hydratation intracellulaire", "Clarté neurale, sans crash"],
    },
    ingredients: {
      en: "Meldonium 800 mg, CoQ10 200 mg, L-Carnitine 100 mg, L-Theanine 100 mg, Vitamin B12 200 mg, Glycerpump 100 mg, L-Arginine 700 mg. 20 ml — 2200 mg/ml.",
      fr: "Meldonium 800 mg, CoQ10 200 mg, L-Carnitine 100 mg, L-Théanine 100 mg, Vitamine B12 200 mg, Glycerpump 100 mg, L-Arginine 700 mg. 20 ml — 2200 mg/ml.",
    },
    usage: {
      en: "Use as part of high-intensity training cycles. Follow the guidance on the box.",
      fr: "À utiliser pendant les cycles d'entraînement intensifs. Suivez les indications de la boîte.",
    },
    description: {
      en: "A premium multi-actif blend engineered for explosive power, oxygen uptake and full neural clarity.",
      fr: "Un mélange multi-actif premium conçu pour la puissance explosive, l'oxygénation et la clarté neurale.",
    },
  },
  {
    slug: "monster-pump-blend",
    name: "Monster Pump Blend",
    tagline: {
      en: "Insane muscle pumps. Enhanced muscle growth.",
      fr: "Pumps musculaires insensés. Croissance amplifiée.",
    },
    category: { en: "Pump", fr: "Pump" },
    price: 145,
    accent: "energy",
    image: monsterImg,
    benefits: {
      en: ["Insane muscle pumps", "Growth hormone stimulation", "Reduced cortisol", "Enhanced recovery"],
      fr: ["Pumps musculaires insensés", "Stimulation de l'hormone de croissance", "Cortisol réduit", "Récupération améliorée"],
    },
    ingredients: {
      en: "L-Arginine 300 mg/ml, L-Citrulline 100 mg/ml, L-Glutamine 100 mg/ml, L-Glycine 50 mg/ml, L-Ornithine 100 mg/ml, L-Lysine 50 mg/ml, Taurine 50 mg/ml, Adenosine Monophosphate 100 mg/ml. 20 ml — 750 mg/ml.",
      fr: "L-Arginine 300 mg/ml, L-Citrulline 100 mg/ml, L-Glutamine 100 mg/ml, L-Glycine 50 mg/ml, L-Ornithine 100 mg/ml, L-Lysine 50 mg/ml, Taurine 50 mg/ml, Adénosine Monophosphate 100 mg/ml. 20 ml — 750 mg/ml.",
    },
    usage: {
      en: "Use before intense training sessions. Follow the guidance on the box.",
      fr: "À utiliser avant les séances intenses. Suivez les indications de la boîte.",
    },
    description: {
      en: "A heavyweight pre-workout blend pairing pump amino acids with AMP for elite training output.",
      fr: "Un mélange pré-entraînement haut de gamme combinant acides aminés et AMP pour l'élite.",
    },
  },
  {
    slug: "muscle-explosion-buffer",
    name: "Muscle Explosion Injection (Buffer)",
    tagline: {
      en: "Buffer fatigue. Extend output.",
      fr: "Tamponnez la fatigue. Prolongez la performance.",
    },
    category: { en: "Buffer", fr: "Tampon" },
    price: 129,
    accent: "energy",
    image: bufferImg,
    benefits: {
      en: ["Lactate buffering support", "Sustained output", "Late-set strength"],
      fr: ["Soutien au tamponnage du lactate", "Puissance soutenue", "Force en fin de série"],
    },
    ingredients: {
      en: "Blend of L-Arginine, L-Carnosine, L-Carnitine & Lecithin (600 mg/ml). 20 ml.",
      fr: "Mélange de L-Arginine, L-Carnosine, L-Carnitine et Lécithine (600 mg/ml). 20 ml.",
    },
    usage: {
      en: "Use during heavy training cycles. Follow the guidance on the box.",
      fr: "À utiliser pendant les cycles d'entraînement lourds. Suivez les indications de la boîte.",
    },
    description: {
      en: "Buffer is built for athletes who refuse to fade in the final sets.",
      fr: "Buffer est conçu pour les athlètes qui refusent de faiblir dans les dernières séries.",
    },
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const accentClasses: Record<Accent, { bg: string; text: string; ring: string; glow: string; chip: string }> = {
  shred:  { bg: "bg-shred",  text: "text-shred",  ring: "ring-shred/40",  glow: "glow-shred",  chip: "bg-shred/10 text-shred"  },
  fat:    { bg: "bg-fat",    text: "text-fat",    ring: "ring-fat/40",    glow: "glow-fat",    chip: "bg-fat/10 text-fat"      },
  energy: { bg: "bg-energy", text: "text-energy", ring: "ring-energy/40", glow: "glow-energy", chip: "bg-energy/10 text-energy"},
  pump:   { bg: "bg-pump",   text: "text-pump",   ring: "ring-pump/40",   glow: "glow-pump",   chip: "bg-pump/10 text-pump"    },
  ice:    { bg: "bg-ice",    text: "text-ice",    ring: "ring-ice/40",    glow: "glow-ice",    chip: "bg-ice/10 text-ice"      },
};
