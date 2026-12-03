import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import {
  OG_IMAGE,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  SITE_URL,
  seoPages,
} from "../data/seo";

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.append(element);
  }
  element.setAttribute("content", content);
}

function setCanonical(url) {
  let element = document.head.querySelector('link[rel="canonical"]');
  if (!element) {
    element = document.createElement("link");
    element.rel = "canonical";
    document.head.append(element);
  }
  element.href = url;
}

export default function RouteSEO() {
  const { pathname } = useLocation();
  const page =
    pathname === "/projects"
      ? seoPages.projects
      : pathname === "/about"
        ? seoPages.about
        : pathname === "/contact"
          ? seoPages.contact
          : pathname === "/"
            ? seoPages.home
            : seoPages.notFound;

  useEffect(() => {
    const canonical = `${SITE_URL}${page.path || pathname}`;
    const socialDescription = page.socialDescription || page.description;
    document.title = page.title;

    setMeta("name", "description", page.description);
    setMeta("name", "author", "Vatsal Saxena");
    setMeta("name", "robots", page.noIndex ? "noindex, nofollow" : "index, follow");
    setMeta("name", "googlebot", page.noIndex ? "noindex, nofollow" : "index, follow");
    setMeta("property", "og:title", page.title);
    setMeta("property", "og:description", socialDescription);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:url", canonical);
    setMeta("property", "og:site_name", "VS Projects");
    setMeta("property", "og:locale", "en_US");
    setMeta("property", "og:image", OG_IMAGE);
    setMeta("property", "og:image:secure_url", OG_IMAGE);
    setMeta("property", "og:image:type", "image/png");
    setMeta("property", "og:image:width", String(OG_IMAGE_WIDTH));
    setMeta("property", "og:image:height", String(OG_IMAGE_HEIGHT));
    setMeta("property", "og:image:alt", "VS Projects by Vatsal Saxena");
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", page.title);
    setMeta("name", "twitter:description", socialDescription);
    setMeta("name", "twitter:image", OG_IMAGE);
    setMeta("name", "twitter:image:alt", "VS Projects by Vatsal Saxena");
    setCanonical(canonical);

    const schema = page.structuredData
      ? JSON.stringify(page.structuredData).replace(/</g, "\\u003c")
      : "";
    let script = document.getElementById("route-structured-data");
    if (schema) {
      if (!script) {
        script = document.createElement("script");
        script.id = "route-structured-data";
        script.type = "application/ld+json";
        document.head.append(script);
      }
      script.textContent = schema;
    } else {
      script?.remove();
    }
  }, [page, pathname]);

  return null;
}
