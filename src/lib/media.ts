/**
 * The backend's local storage stub returns absolute URLs such as
 * `http://localhost:4000/storage/photos/x.jpeg`. Rewrite those to the
 * same-origin `/storage/...` path, which the middleware proxies to the
 * backend — so the browser never needs to reach the API host directly.
 * Other URLs (Cloudinary, Unsplash, …) are returned unchanged.
 */
export function mediaUrl(url?: string | null): string {
  if (!url) return "";
  return url.replace(/^https?:\/\/[^/]+(?=\/storage\/)/, "");
}

/**
 * True for files users uploaded (backend /storage proxy or Cloudinary). These
 * skip Next's image optimizer: Cloudinary already serves them from its CDN,
 * and /storage files would otherwise be fetched server-side.
 */
export function isUploadedMedia(url: string): boolean {
  return url.startsWith("/storage/") || url.startsWith("https://res.cloudinary.com/");
}
