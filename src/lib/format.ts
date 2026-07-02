export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

const BASE = import.meta.env.BASE_URL;

// Prefix an internal, root-relative path with the configured base path.
// Leaves absolute URLs, mail/tel links, pure fragments, and data URIs untouched.
export function withBase(path = ""): string {
  if (!path || /^(?:https?:|mailto:|tel:|data:|#)/i.test(path) || path.startsWith("//")) {
    return path;
  }
  const b = BASE.replace(/\/$/, "");
  return path.startsWith("/") ? b + path : `${b}/${path}`;
}

// Rewrite root-relative src/href attributes inside a raw HTML string to include the base path.
export function withBaseHtml(html = ""): string {
  const b = BASE.replace(/\/$/, "");
  if (!b) return html;
  return html.replace(/(src|href)=(["'])\/(?!\/)/gi, `$1=$2${b}/`);
}
