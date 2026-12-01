import assert from "node:assert/strict";

const baseUrl = process.env.AUDIT_BASE_URL ?? process.argv[2] ?? "http://127.0.0.1:3001";
const canonicalOrigin = "https://www.socialmediamarketing.vip";
const checked = [];
const paths = [
  "/",
  "/pricing",
  "/contact",
  "/locations/rockville-social-media-management",
  "/locations/frederick-social-media-management",
  "/blog/social-media-management-cost-maryland",
  "/blog/local-business-social-media-strategy",
  "/sample-social-media-calendar",
  "/services/facebook-instagram-management",
  "/locations/towson-social-media-management",
  "/locations/annapolis-social-media-management"
];

for (const path of paths) {
  const response = await fetch(`${baseUrl}${path}`);
  assert.equal(response.status, 200, `${path}: HTTP status`);
  const html = await response.text();
  const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
  assert.ok(main, `${path}: server-rendered main content`);
  assert.equal((main.match(/<h1\b/g) ?? []).length, 1, `${path}: one H1`);
  assert.ok(!/style="[^"]*opacity:\s*0(?:[;"\s]|$)/.test(main), `${path}: content visible before JavaScript`);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.equal(canonical && new URL(canonical).href, new URL(path, canonicalOrigin).href, `${path}: canonical`);

  const graph = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
    .flatMap((match) => JSON.parse(match[1])["@graph"] ?? []);
  const text = normalize(main);
  for (const faq of graph.filter((node) => node["@type"] === "FAQPage")) {
    for (const question of faq.mainEntity) {
      assert.ok(text.includes(normalize(question.name)), `${path}: FAQ question appears on page`);
      assert.ok(text.includes(normalize(question.acceptedAnswer.text)), `${path}: FAQ answer appears on page`);
    }
  }

  if (path === "/pricing") {
    const service = graph.find((node) => node["@type"] === "Service");
    assert.deepEqual(service.offers.map((offer) => offer.price), ["400", "800", "1500"]);
    for (const offer of service.offers) {
      assert.equal(offer.priceSpecification.referenceQuantity.unitText, "month");
    }
  }
  if (path.startsWith("/blog/")) {
    assert.ok(main.includes('href="/pricing"'), `${path}: pricing link`);
    assert.ok(main.includes('href="/industries/'), `${path}: relevant industry links`);
    assert.ok(main.includes('href="/locations/'), `${path}: relevant location links`);
    const article = graph.find((node) => node["@type"] === "BlogPosting");
    assert.equal(article.datePublished, "2026-10-02");
    assert.equal(article.dateModified, path.endsWith("local-business-social-media-strategy") ? "2026-12-01" : "2026-10-02");
  }
  if (path === "/contact") {
    assert.ok(main.includes('name="adBudget"'), "Optional budget input exists");
    const budget = main.match(/<select[^>]*name="adBudget"[^>]*>/)?.[0];
    assert.ok(budget && !/\brequired\b/.test(budget), "Ad budget is not mandatory");
  }
  checked.push(path);
}

const sitemap = await (await fetch(`${baseUrl}/sitemap.xml`)).text();
const sitemapUrls = new Set([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => new URL(match[1]).href));
for (const path of paths) assert.ok(sitemapUrls.has(new URL(path, canonicalOrigin).href), `${path}: sitemap coverage`);
const contractorEntry = sitemap.match(/<url>\s*<loc>[^<]*\/industries\/social-media-for-contractors<\/loc>([\s\S]*?)<\/url>/)?.[1];
assert.ok(contractorEntry?.includes("2026-07-16"), "Unchanged guide retains its actual modification date");

for (const path of ["/services/not-a-service", "/locations/not-a-location", "/blog/not-an-article"]) {
  const response = await fetch(`${baseUrl}${path}`);
  assert.equal(response.status, 404, `${path}: genuine 404, not a soft 404`);
}

console.log(JSON.stringify({ baseUrl, checked, checks: "Server visibility, metadata, matching FAQs, monthly prices, optional budget, internal links, dates, and 404s passed." }, null, 2));

function normalize(value) {
  return value
    .replace(/<[^>]+>/g, " ")
    .replace(/&(amp|lt|gt|quot|apos|#39|#x27|nbsp);/g, (_, entity) => ({ amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", "#39": "'", "#x27": "'", nbsp: " " })[entity])
    .replace(/\s+/g, " ")
    .trim();
}
