import type { ServiceKey } from '../data';

export interface Item {
  t: string;
  d?: string;
}

/** Visas paslaugos puslapio turinys — vienas objektas vienam puslapiui. */
export interface ServiceContent {
  key: ServiceKey;
  /** Kontaktų formos pasirinkimas (turi sutapti su ContactForm SERVICE_OPTIONS) */
  formService: string;
  eyebrow: string;
  h1: string;
  h1Soft: string;
  lead: string;
  heroImage: string;
  primaryCta: string;
  secondaryCta: { label: string; href: string };

  problem?: {
    title: string;
    lead?: string;
    items: Item[];
    image: string;
    cardTitle: string;
    cardText: string;
  };

  solution: {
    title: string;
    paragraphs?: string[];
    points: Item[];
    image: string;
    cardLabel: string;
    cta: string;
  };

  /** Tekstiniai blokai tamsioje dalyje ("Kaip tai veikia", "Strategija" ir pan.) */
  explainers?: { tag: string; title: string; text: string[] }[];

  included?: { tag: string; title: string; intro?: string[]; items: Item[] };

  process: { title: string; steps: Item[] };

  fit?: { title: string; items: Item[] };

  trust?: { tag: string; title: string; lead?: string[]; items: Item[] };

  faq: { q: string; a: string }[];

  final: { title: string; lead: string };
}
