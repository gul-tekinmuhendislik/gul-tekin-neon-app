export type FormPageUrls = {
  source_url: string;
  form_url: string;
};

/** Carry the originating page through Next.js client-side navigation. */
export function buildContactHref(sourcePath: string): string {
  const query = new URLSearchParams({ source_url: sourcePath });
  return `/contact?${query.toString()}`;
}

/** Only include source URLs belonging to the site, not external referrers. */
export function getFormPageUrls(
  formUrl: string,
  referrerUrl = "",
): FormPageUrls {
  const current = new URL(formUrl);
  const candidates = [current.searchParams.get("source_url"), referrerUrl];

  for (const candidate of candidates) {
    if (!candidate) continue;

    try {
      const source = new URL(candidate, current);
      if (
        (source.protocol === "https:" || source.protocol === "http:") &&
        source.origin === current.origin &&
        !source.username &&
        !source.password
      ) {
        return { source_url: source.href, form_url: current.href };
      }
    } catch {
      // An invalid source must never prevent the contact form from submitting.
    }
  }

  return { source_url: current.href, form_url: current.href };
}
