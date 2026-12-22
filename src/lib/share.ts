// The public address. Link previews need full URLs, so update this if the site moves to a new domain.
export const SITE_URL = "https://sejlaali.vercel.app";

/** Tags for the card shown when a page's link is sent to someone. */
export function shareTags(path: string) {
  const image = `${SITE_URL}/share-preview.png`;
  const alt =
    "Sejla Ali, UI and product engineer in New York, beside an illustration of Sejla working at a desk by a window";
  return [
    { property: "og:site_name", content: "Sejla Ali" },
    { property: "og:url", content: `${SITE_URL}${path}` },
    { property: "og:image", content: image },
    { property: "og:image:type", content: "image/png" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: alt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: image },
    { name: "twitter:image:alt", content: alt },
  ];
}
