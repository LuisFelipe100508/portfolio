// Endereço público do site, usado em links absolutos (SEO, sitemap).
// Em produção, defina SITE_URL com o seu domínio.
export const siteUrl = (process.env.SITE_URL ?? "http://localhost:3000").replace(
  /\/$/,
  "",
);