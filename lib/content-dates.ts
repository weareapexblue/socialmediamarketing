const originalDate = "2026-07-16";
const refreshedDate = "2026-10-02";
const refreshedPaths = new Set(["/", "/pricing", "/blog", "/maryland-social-media-management"]);

const decemberUpdates = new Set([
  "/", "/pricing", "/blog", "/sample-social-media-calendar",
  "/industries/social-media-for-coffee-shops",
  "/locations/towson-social-media-management", "/locations/annapolis-social-media-management",
  "/locations/rockville-social-media-management", "/services/facebook-instagram-management"
]);

export function contentModifiedAt(path: string) {
  if (decemberUpdates.has(path)) return "2026-12-01";
  return refreshedPaths.has(path) || path.startsWith("/locations/") || path.startsWith("/services/")
    ? refreshedDate
    : originalDate;
}
