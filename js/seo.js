/**
 * SEO injection — runs early from config.js
 */
(function () {
  if (typeof SITE_CONFIG === "undefined") return;

  const { seo, site, theme } = SITE_CONFIG;
  const head = document.head;

  document.documentElement.lang = seo.locale?.split("_")[0] || "en";

  function setMeta(name, content, isProperty) {
    if (!content) return;
    const attr = isProperty ? "property" : "name";
    let el = head.querySelector(`meta[${attr}="${name}"]`);
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attr, name);
      head.appendChild(el);
    }
    el.content = content;
  }

  document.title = seo.title;

  setMeta("description", seo.description);
  setMeta("keywords", seo.keywords);
  setMeta("robots", seo.robots?.allowAll !== false ? "index, follow" : "noindex, nofollow");

  if (seo.canonicalUrl) {
    let link = head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      head.appendChild(link);
    }
    link.href = seo.canonicalUrl;
  }

  setMeta("og:type", "website", true);
  setMeta("og:site_name", site.name, true);
  setMeta("og:title", seo.title, true);
  setMeta("og:description", seo.description, true);
  setMeta("og:url", seo.canonicalUrl, true);
  setMeta("og:image", seo.ogImage, true);
  setMeta("og:locale", seo.locale, true);

  setMeta("twitter:card", "summary_large_image");
  setMeta("twitter:site", seo.twitterHandle);
  setMeta("twitter:title", seo.title);
  setMeta("twitter:description", seo.description);
  setMeta("twitter:image", seo.ogImage);

  if (theme?.fonts?.googleFontsUrl) {
    const preconnect1 = document.createElement("link");
    preconnect1.rel = "preconnect";
    preconnect1.href = "https://fonts.googleapis.com";
    head.appendChild(preconnect1);

    const preconnect2 = document.createElement("link");
    preconnect2.rel = "preconnect";
    preconnect2.href = "https://fonts.gstatic.com";
    preconnect2.crossOrigin = "anonymous";
    head.appendChild(preconnect2);

    const fontLink = document.createElement("link");
    fontLink.rel = "stylesheet";
    fontLink.href = theme.fonts.googleFontsUrl;
    head.appendChild(fontLink);
  }
})();
