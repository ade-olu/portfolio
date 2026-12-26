// Every page search engines should list; add new pages here
const paths = [
  "/",
  "/works/footyseasons",
  "/works/workdesign",
  "/works/talkease",
  "/works/vect",
  "/works/travu",
  "/works/liveperson-risk-assessment",
  "/designs/ui",
  "/designs/illustrations",
  "/designs/3d",
];

export default defineEventHandler((event) => {
  const { siteUrl } = useRuntimeConfig(event).public;
  const urls = paths.map((path) => `<url><loc>${siteUrl}${path}</loc></url>`);
  setHeader(event, "content-type", "application/xml; charset=utf-8");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;
});
