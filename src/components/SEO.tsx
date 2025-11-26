import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description?: string;
  canonical?: string;
  openGraph?: {
    title?: string;
    description?: string;
    url?: string;
    type?: 'website' | 'article' | 'profile';
    image?: string;
  };
  twitter?: {
    card?: 'summary' | 'summary_large_image';
    site?: string;
    creator?: string;
  };
  schema?: Record<string, any>;
}

export const SEO = ({ 
  title, 
  description, 
  canonical, 
  openGraph, 
  twitter,
  schema 
}: SEOProps) => {
  const siteName = "Dom Garaventa";
  const baseUrl = "https://domgaraventa.com"; // You might want to make this configurable
  const defaultDescription = "Personal website and portfolio showcasing work in marketing, growth strategies, and web3 innovation.";
  const defaultImage = `${baseUrl}/og-image.png`; // Ensure this image exists or update path

  const fullTitle = `${title} | ${siteName}`;
  const metaDescription = description || defaultDescription;
  const metaUrl = canonical || openGraph?.url || (typeof window !== 'undefined' ? window.location.href : baseUrl);
  const metaImage = openGraph?.image || defaultImage;

  return (
    <Helmet>
      {/* Standard Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      {canonical && <link rel="canonical" href={canonical} />}

      {/* Open Graph */}
      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={openGraph?.title || fullTitle} />
      <meta property="og:description" content={openGraph?.description || metaDescription} />
      <meta property="og:url" content={metaUrl} />
      <meta property="og:type" content={openGraph?.type || 'website'} />
      <meta property="og:image" content={metaImage} />

      {/* Twitter */}
      <meta name="twitter:card" content={twitter?.card || 'summary_large_image'} />
      {twitter?.site && <meta name="twitter:site" content={twitter.site} />}
      {twitter?.creator && <meta name="twitter:creator" content={twitter.creator} />}
      <meta name="twitter:title" content={openGraph?.title || fullTitle} />
      <meta name="twitter:description" content={openGraph?.description || metaDescription} />
      <meta name="twitter:image" content={metaImage} />

      {/* JSON-LD Schema */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </Helmet>
  );
};

