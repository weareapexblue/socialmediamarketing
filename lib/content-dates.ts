const originalDate = "2026-07-16";
const refreshedDate = "2026-10-02";
const refreshedPaths = new Set(["/", "/pricing", "/blog", "/maryland-social-media-management"]);

export function contentModifiedAt(path: string) {
  return refreshedPaths.has(path) || path.startsWith("/locations/") || path.startsWith("/services/")
    ? refreshedDate
    : originalDate;
}
