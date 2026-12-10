/**
 * Turns a path to a file in public/ (e.g. "/projects/bara/logo.png") into a URL that
 * works wherever the site is hosted, including under a sub-path such as /portfolio/
 * on GitHub Pages.
 */
export function asset(path: string): string {
  return import.meta.env.BASE_URL + path.replace(/^\//, "");
}

/** The small (720 px) copy of a project image, for cards and thumbnails: "a.webp" -> "a.thumb.webp". */
export function thumb(path: string): string {
  return path.replace(/\.webp$/, ".thumb.webp");
}
