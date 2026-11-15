import { Helmet } from "react-helmet-async";
import { absoluteUrl, buildJsonLd, defaultDescription, defaultTitle, siteConfig, siteRoutes } from "../../seo.config.js";

type SeoProps = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
};

/**
 * Route metadata comes from seo.config.js so the runtime <head> always matches the
 * prerendered one that crawlers see. Props only matter for routes that aren't in the config.
 */
const Seo = ({ title, description, path = "/", image = siteConfig.image, noIndex = false }: SeoProps) => {
  const route = siteRoutes.find((r) => r.path === path);
  const resolvedTitle = route?.title ?? (title ? `${siteConfig.siteName} | ${title}` : defaultTitle);
  const resolvedDescription = route?.description ?? description ?? defaultDescription;
  const canonicalUrl = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  const jsonLd = route ? buildJsonLd(route) : null;

  return (
    <Helmet>
      <html lang="en" />
      <title>{resolvedTitle}</title>
      <meta name="description" content={resolvedDescription} />
      <meta
        name="robots"
        content={noIndex ? "noindex, nofollow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"}
      />
      <meta name="keywords" content={siteConfig.keywords.join(", ")} />
      <meta name="author" content={siteConfig.author} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content={siteConfig.type} />
      <meta property="og:site_name" content={siteConfig.siteName} />
      <meta property="og:locale" content={siteConfig.locale} />
      <meta property="og:title" content={resolvedTitle} />
      <meta property="og:description" content={resolvedDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={siteConfig.imageAlt} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={siteConfig.twitterHandle} />
      <meta name="twitter:creator" content={siteConfig.twitterHandle} />
      <meta name="twitter:title" content={resolvedTitle} />
      <meta name="twitter:description" content={resolvedDescription} />
      <meta name="twitter:image" content={imageUrl} />
      <meta name="twitter:image:alt" content={siteConfig.imageAlt} />

      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  );
};

export default Seo;
