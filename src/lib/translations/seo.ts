import { Language } from "@/types";

export interface LocalizedSeo {
  title: string;
  description: string;
  keywords: string[];
  ogLocale: string;
}

export const LOCALIZED_SEO: Record<Language, LocalizedSeo> = {
  en: {
    title: "White-Label Platforms for Streaming and E-Commerce",
    description:
      "Launch a branded micro drama platform, online store with shopping apps, or widescreen OTT service. Compare packages for deployment on your cloud.",
    keywords: [
      "white label software platforms",
      "pre-built ecommerce store",
      "micro drama platform",
      "white label ott platform",
      "reelshort clone app",
      "netflix clone app",
      "self hosted ecommerce platform",
      "private cloud software deployment",
      "flutter app development",
      "nextjs web development",
    ],
    ogLocale: "en_US",
  },
  es: {
    title: "Plataformas de marca blanca para streaming y comercio electrónico",
    description:
      "Lanza una plataforma de dramas cortos, un servicio OTT panorámico o una tienda online con apps. Compara las opciones para tu propia nube.",
    keywords: [
      "plataformas software marca blanca",
      "tienda ecommerce marca blanca",
      "plataforma micro drama 9:16",
      "plataforma ott streaming",
      "clon reelshort con codigo fuente",
      "desarrollo software nube propia",
    ],
    ogLocale: "es_ES",
  },
  de: {
    title: "White-Label-Plattformen für Streaming und E-Commerce",
    description:
      "Starten Sie eine Kurzdrama-Plattform, einen OTT-Dienst oder einen Onlineshop mit Apps unter Ihrer Marke. Vergleichen Sie Pakete für Ihre Cloud.",
    keywords: [
      "white label software plattformen",
      "fertiger online shop eigene cloud",
      "kurzserien streaming plattform",
      "ott video plattform einmalzahlung",
      "reelshort klon app",
      "software entwicklung private cloud",
    ],
    ogLocale: "de_DE",
  },
  fr: {
    title: "Plateformes en marque blanche pour le streaming et l’e-commerce",
    description:
      "Lancez des séries courtes, un service OTT ou une boutique avec applications à votre marque. Comparez les offres à déployer sur votre cloud.",
    keywords: [
      "plateformes logicielles marque blanche",
      "boutique ecommerce marque blanche",
      "plateforme mini series 9:16",
      "plateforme streaming video ott",
      "clone reelshort code source",
      "deploiement cloud prive",
    ],
    ogLocale: "fr_FR",
  },
  hi: {
    title: "स्ट्रीमिंग और ई-कॉमर्स के लिए व्हाइट लेबल प्लेटफ़ॉर्म",
    description:
      "अपने ब्रांड का शॉर्ट ड्रामा प्लेटफ़ॉर्म, OTT सेवा या शॉपिंग ऐप्स वाला स्टोर लॉन्च करें। अपने क्लाउड पर डिप्लॉयमेंट के पैकेज देखें।",
    keywords: [
      "व्हाइट लेबल सॉफ्टवेयर प्लेटफॉर्म",
      "रेडीमेड ईकॉमर्स स्टोर",
      "शॉर्ट ड्रामा प्लेटफॉर्म",
      "ओटीटी वीडियो स्ट्रीमिंग ऐप",
      "रीलशॉर्ट क्लोन ऐप",
      "प्राइवेट क्लाउड सॉफ्टवेयर",
    ],
    ogLocale: "hi_IN",
  },
};

// Supplemental keywords for the streaming product families. Titles and descriptions live in the shared message catalog.
export const STREAMING_KEYWORDS: Record<"ott-streaming" | "short-drama", Record<Language, string[]>> = {
  "ott-streaming": {
    "en": [
      "ott platform development company",
      "video streaming app development",
      "reelshort clone app with source code",
      "netflix clone app",
      "ready to deploy streaming app",
      "ott platform one time payment self hosted",
      "video streaming app developers"
    ],
    "es": [
      "desarrollo plataforma ott",
      "desarrollo app streaming video",
      "clon netflix con codigo fuente",
      "streaming video autohospedado pago unico",
      "app de streaming lista para desplegar"
    ],
    "de": [
      "ott plattform entwicklung",
      "video streaming app entwicklung",
      "netflix klon quellcode",
      "video streaming plattform einmalzahlung",
      "einsatzbereite streaming app"
    ],
    "fr": [
      "developpement plateforme ott",
      "application streaming video",
      "clone netflix code source",
      "streaming video heberge paiement unique",
      "solution streaming prete au deploiement"
    ],
    "hi": [
      "ओटीटी प्लेटफॉर्म डेवलपमेंट",
      "वीडियो स्ट्रीमिंग ऐप डेवलपमेंट",
      "नेटफ्लिक्स क्लोन ऐप सोर्स कोड",
      "सेल्फ होस्टेड वीडियो स्ट्रीमिंग ऐप",
      "रेडी टू डिप्लॉय वीडियो ऐप"
    ]
  },
  "short-drama": {
    "en": [
      "short drama app development company",
      "reelshort clone app with source code",
      "dramabox white label platform",
      "vertical video streaming platform",
      "micro drama software solution",
      "short drama apps and website"
    ],
    "es": [
      "desarrollo app micro drama 9:16",
      "clon reelshort con codigo fuente",
      "dramabox marca blanca",
      "streaming videos verticales",
      "software series cortas"
    ],
    "de": [
      "kurzdrama plattform white label",
      "reelshort klon app",
      "dramabox alternative software",
      "vertikales video streaming",
      "kurzfilm serien app"
    ],
    "fr": [
      "developpement app mini serie 9:16",
      "clone reelshort code source",
      "dramabox marque blanche",
      "streaming video vertical",
      "application courts metrages"
    ],
    "hi": [
      "शॉर्ट ड्रामा ऐप डेवलपमेंट",
      "रीलशॉर्ट क्लोन ऐप सोर्स कोड",
      "ड्रामाबॉक्स व्हाइट लेबल",
      "वर्टिकल वीडियो स्ट्रीमिंग",
      "शॉर्ट सीरीज सॉफ्टवेयर"
    ]
  }
};
