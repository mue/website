/** A language's own words with those translated in Mue */
export async function loadTranslation(locale: string): Promise<Record<string, unknown>> {
  const [site, shared] = await Promise.all([
    import(`@/messages/${locale}.json`),
    // Mue may have nothing for a language the website has
    import(`@/messages-from-mue/${locale}.json`).catch(() => ({ default: {} })),
  ]);

  return { ...site.default, ...shared.default };
}
