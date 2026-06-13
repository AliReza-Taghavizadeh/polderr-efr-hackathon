/**
 * Multilingual architecture scaffold.
 *
 * The spec requires designing for NL / EN / AR / FR (Arabic is RTL). Routing is
 * not yet locale-prefixed; this module defines the locale set, text direction,
 * and a dictionary accessor so UI strings can be migrated incrementally without
 * structural changes later.
 */

export const locales = ["en", "nl", "ar", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  nl: "Nederlands",
  ar: "\u0627\u0644\u0639\u0631\u0628\u064a\u0629",
  fr: "Francais",
};

/** Text direction - Arabic is right-to-left. */
export function dir(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

type Dictionary = {
  nav: { organizations: string; map: string; partnerships: string; about: string };
  cta: { joinNgo: string; becomePartner: string; explore: string };
};

const dictionaries: Record<Locale, Dictionary> = {
  en: {
    nav: { organizations: "Organizations", map: "Map", partnerships: "Partnerships", about: "About" },
    cta: { joinNgo: "Join as NGO", becomePartner: "Become a partner", explore: "Explore organizations" },
  },
  nl: {
    nav: { organizations: "Organisaties", map: "Kaart", partnerships: "Samenwerkingen", about: "Over ons" },
    cta: { joinNgo: "Doe mee als NGO", becomePartner: "Word partner", explore: "Ontdek organisaties" },
  },
  ar: {
    nav: {
      organizations: "\u0627\u0644\u0645\u0646\u0638\u0645\u0627\u062a",
      map: "\u0627\u0644\u062e\u0631\u064a\u0637\u0629",
      partnerships: "\u0627\u0644\u0634\u0631\u0627\u0643\u0627\u062a",
      about: "\u0645\u0646 \u0646\u062d\u0646",
    },
    cta: {
      joinNgo: "\u0627\u0646\u0636\u0645 \u0643\u0645\u0646\u0638\u0645\u0629",
      becomePartner: "\u0643\u0646 \u0634\u0631\u064a\u0643\u0627",
      explore: "\u0627\u0633\u062a\u0643\u0634\u0641 \u0627\u0644\u0645\u0646\u0638\u0645\u0627\u062a",
    },
  },
  fr: {
    nav: { organizations: "Organisations", map: "Carte", partnerships: "Partenariats", about: "A propos" },
    cta: { joinNgo: "Rejoindre en tant qu'ONG", becomePartner: "Devenir partenaire", explore: "Explorer les organisations" },
  },
};

export function getDictionary(locale: Locale = defaultLocale): Dictionary {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}

const chatPhrasebook: Record<string, Partial<Record<Locale, string>>> = {
  hi: { nl: "Hoi!", fr: "Salut !", ar: "\u0645\u0631\u062d\u0628\u0627!" },
  "thank you": { nl: "Dank je", fr: "Merci", ar: "\u0634\u0643\u0631\u0627" },
  "hi we saw your profile on efr and love the mission": {
    nl: "Hoi! We zagen jullie profiel op GROOOT en vinden de missie inspirerend.",
    fr: "Bonjour ! Nous avons vu votre profil sur GROOOT et aimons votre mission.",
    ar: "\u0645\u0631\u062d\u0628\u0627! \u0631\u0623\u064a\u0646\u0627 \u0645\u0644\u0641\u0643\u0645 \u0639\u0644\u0649 GROOOT \u0648\u0646\u062d\u0628 \u0631\u0633\u0627\u0644\u062a\u0643\u0645.",
  },
  "hi we saw your profile on grooot and love the mission": {
    nl: "Hoi! We zagen jullie profiel op GROOOT en vinden de missie inspirerend.",
    fr: "Bonjour ! Nous avons vu votre profil sur GROOOT et aimons votre mission.",
    ar: "\u0645\u0631\u062d\u0628\u0627! \u0631\u0623\u064a\u0646\u0627 \u0645\u0644\u0641\u0643\u0645 \u0639\u0644\u0649 GROOOT \u0648\u0646\u062d\u0628 \u0631\u0633\u0627\u0644\u062a\u0643\u0645.",
  },
  "wed love to learn more about your solar academy and how we could fund a cohort": {
    nl: "We willen graag meer weten over jullie solar academy en hoe we een cohort kunnen financieren.",
    fr: "Nous aimerions en savoir plus sur votre academie solaire et la maniere de financer une cohorte.",
    ar: "\u0646\u0648\u062f \u0645\u0639\u0631\u0641\u0629 \u0627\u0644\u0645\u0632\u064a\u062f \u0639\u0646 \u0623\u0643\u0627\u062f\u064a\u0645\u064a\u062a\u0643\u0645 \u0644\u0644\u0637\u0627\u0642\u0629 \u0627\u0644\u0634\u0645\u0633\u064a\u0629 \u0648\u0643\u064a\u0641 \u064a\u0645\u0643\u0646\u0646\u0627 \u062a\u0645\u0648\u064a\u0644 \u062f\u0641\u0639\u0629.",
  },
  "thank you so much a full cohort is eur18k and trains 60 women happy to share a breakdown": {
    nl: "Heel erg bedankt! Een volledig cohort kost EUR 18k en traint 60 vrouwen. We delen graag een overzicht.",
    fr: "Merci beaucoup ! Une cohorte complete coute 18 k EUR et forme 60 femmes. Nous pouvons partager le detail.",
    ar: "\u0634\u0643\u0631\u0627 \u062c\u0632\u064a\u0644\u0627! \u0627\u0644\u062f\u0641\u0639\u0629 \u0627\u0644\u0643\u0627\u0645\u0644\u0629 \u062a\u0643\u0644\u0641 18 \u0623\u0644\u0641 \u064a\u0648\u0631\u0648 \u0648\u062a\u062f\u0631\u0628 60 \u0627\u0645\u0631\u0623\u0629. \u064a\u0633\u0639\u062f\u0646\u0627 \u0645\u0634\u0627\u0631\u0643\u0629 \u0627\u0644\u062a\u0641\u0627\u0635\u064a\u0644.",
  },
  "hello neighbours could we cohost a mentorship session next month": {
    nl: "Hallo buren! Kunnen we volgende maand samen een mentorsessie organiseren?",
    fr: "Bonjour voisins ! Pourrions-nous coorganiser une session de mentorat le mois prochain ?",
    ar: "\u0645\u0631\u062d\u0628\u0627 \u062c\u064a\u0631\u0627\u0646\u0646\u0627! \u0647\u0644 \u064a\u0645\u0643\u0646\u0646\u0627 \u062a\u0646\u0638\u064a\u0645 \u062c\u0644\u0633\u0629 \u0625\u0631\u0634\u0627\u062f \u0645\u0634\u062a\u0631\u0643\u0629 \u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u0645\u0642\u0628\u0644\u061f",
  },
  "absolutely lets combine our networks ill send some dates": {
    nl: "Zeker, laten we onze netwerken combineren. Ik stuur een paar data.",
    fr: "Absolument, combinons nos reseaux. J'enverrai quelques dates.",
    ar: "\u0628\u0627\u0644\u062a\u0623\u0643\u064a\u062f\u060c \u0644\u0646\u062c\u0645\u0639 \u0634\u0628\u0643\u0627\u062a\u0646\u0627. \u0633\u0623\u0631\u0633\u0644 \u0628\u0639\u0636 \u0627\u0644\u0645\u0648\u0627\u0639\u064a\u062f.",
  },
  "your application has moved to under review well be in touch shortly": {
    nl: "Je aanvraag is verplaatst naar In beoordeling. We nemen binnenkort contact op.",
    fr: "Votre candidature est passee en cours d'examen. Nous vous contacterons bientot.",
    ar: "\u062a\u0645 \u0646\u0642\u0644 \u0637\u0644\u0628\u0643 \u0625\u0644\u0649 \u0642\u064a\u062f \u0627\u0644\u0645\u0631\u0627\u062c\u0639\u0629. \u0633\u0646\u062a\u0648\u0627\u0635\u0644 \u0645\u0639\u0643 \u0642\u0631\u064a\u0628\u0627.",
  },
  "could we schedule a call this week": {
    nl: "Kunnen we deze week een gesprek plannen?",
    fr: "Pouvons-nous planifier un appel cette semaine ?",
    ar: "\u0647\u0644 \u064a\u0645\u0643\u0646\u0646\u0627 \u062a\u062d\u062f\u064a\u062f \u0645\u0643\u0627\u0644\u0645\u0629 \u0647\u0630\u0627 \u0627\u0644\u0623\u0633\u0628\u0648\u0639\u061f",
  },
  "we can support this project": {
    nl: "We kunnen dit project steunen.",
    fr: "Nous pouvons soutenir ce projet.",
    ar: "\u064a\u0645\u0643\u0646\u0646\u0627 \u062f\u0639\u0645 \u0647\u0630\u0627 \u0627\u0644\u0645\u0634\u0631\u0648\u0639.",
  },
};

function normalizeChatText(text: string): string {
  return text
    .replace(/€/g, "EUR")
    .replace(/&/g, "and")
    .replace(/[^\p{Letter}\p{Number}\s]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

/**
 * Lightweight live translation helper for chat.
 * It normalizes punctuation/currency so messages from the DB and optimistic UI
 * still match the phrasebook, then falls back to the original text.
 */
export function translateChatMessage(text: string, locale: Locale): string {
  if (locale === "en") return text;
  return chatPhrasebook[normalizeChatText(text)]?.[locale] ?? text;
}
