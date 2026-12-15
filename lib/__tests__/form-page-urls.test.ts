import { buildContactHref, getFormPageUrls } from "../form-page-urls";

describe("form page URLs", () => {
  const origin = "https://gul-tekinmuhendislik.com";

  it("carries a product URL even when a client navigation has no referrer", () => {
    const formUrl = origin + buildContactHref("/urunler/17x2-yerden-isitma-borusu");
    expect(getFormPageUrls(formUrl)).toEqual({
      source_url: origin + "/urunler/17x2-yerden-isitma-borusu",
      form_url: formUrl,
    });
  });

  it("prefers the explicit product over an older document referrer", () => {
    const formUrl = origin + buildContactHref("/urunler/su-deposu");
    expect(getFormPageUrls(formUrl, origin + "/").source_url).toBe(
      origin + "/urunler/su-deposu",
    );
  });

  it("retains a GitHub Pages base path in the originating URL", () => {
    const path = "/gul-tekin-neon-app/urunler/su-deposu";
    const formUrl = origin + "/gul-tekin-neon-app" + buildContactHref(path);
    expect(getFormPageUrls(formUrl).source_url).toBe(origin + path);
  });

  it("round-trips encoded slugs, query parameters, and fragments", () => {
    const path = "/urunler/%C4%B1s%C4%B1-pompas%C4%B1?model=17%2F2#teknik";
    const formUrl = origin + buildContactHref(path);
    expect(getFormPageUrls(formUrl).source_url).toBe(origin + path);
  });

  it("falls back to a same-site referrer for an ordinary contact link", () => {
    expect(getFormPageUrls(origin + "/contact", origin + "/urunler/su-deposu")).toEqual({
      source_url: origin + "/urunler/su-deposu",
      form_url: origin + "/contact",
    });
  });

  it("ignores an external source and uses a valid same-site referrer", () => {
    const formUrl = origin + buildContactHref("https://example.com/private");
    expect(getFormPageUrls(formUrl, origin + "/urunler/su-deposu").source_url).toBe(
      origin + "/urunler/su-deposu",
    );
  });

  it("uses the form URL for a direct visit without leaking external referrers", () => {
    expect(getFormPageUrls(origin + "/contact", "https://example.com/private")).toEqual({
      source_url: origin + "/contact",
      form_url: origin + "/contact",
    });
  });

  it("rejects script URLs and malformed source values without throwing", () => {
    for (const path of ["javascript:alert(1)", "http://[invalid", "//example.com/path"]) {
      const formUrl = origin + buildContactHref(path);
      expect(getFormPageUrls(formUrl).source_url).toBe(formUrl);
    }
  });

  it("accepts a full same-origin URL and rejects URLs containing credentials", () => {
    const source = origin + "/urunler/su-deposu";
    expect(getFormPageUrls(origin + buildContactHref(source)).source_url).toBe(source);
    const formUrl = origin + buildContactHref("https://user:pass@gul-tekinmuhendislik.com/x");
    expect(getFormPageUrls(formUrl).source_url).toBe(formUrl);
  });
});
