/** Bavarian ("BA") has no Intl locale data, so dates and numbers fall back to German formatting. */
export const toIntlLocale = (language: string) => {
    if (language === "BA") return "de-DE";
    if (language === "pt-BR" || language === "PT-BR" || language === "pt") return "pt-BR";
    return language;
};
