/**
 * Turns a path to a file in public/ (e.g. "/projects/bara/logo.png") into a URL that
 * works wherever the site is hosted, including under a sub-path such as /porto-v2/
 * on GitHub Pages.
 */
export function asset(path: string): string {
  return import.meta.env.BASE_URL + path.replace(/^\//, "");
}
