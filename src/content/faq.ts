export type FaqItem = {
  id: string;
  tags: string[];
  qKey: string;
  aKey: string;
};

export const FAQ: FaqItem[] = [
  {
    id: "i18n",
    tags: ["i18n", "language", "setup"],
    qKey: "resources.faq.items.i18n.q",
    aKey: "resources.faq.items.i18n.a",
  },
  {
    id: "keys",
    tags: ["fallback", "keys", "translation"],
    qKey: "resources.faq.items.keys.q",
    aKey: "resources.faq.items.keys.a",
  },
  {
    id: "seo",
    tags: ["seo", "meta", "discoverability"],
    qKey: "resources.faq.items.seo.q",
    aKey: "resources.faq.items.seo.a",
  },
  {
    id: "fonts",
    tags: ["typography", "fonts", "cjk"],
    qKey: "resources.faq.items.fonts.q",
    aKey: "resources.faq.items.fonts.a",
  }
];
