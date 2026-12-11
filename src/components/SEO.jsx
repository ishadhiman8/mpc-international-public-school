import React from 'react';
import { Helmet } from 'react-helmet-async';

const defaultSEO = {
  title: "Best School in Karmaha Dhani, District Maharajganj | MPC International Public School",
  description: "MPC International Public School is recognized as the best school in Karmaha Dhani, District Maharajganj. Premier government-recognized English medium school offering activity-based learning and ethics from Pre-Nursery to Class 8th.",
  keywords: "Best School in Karmaha Dhani, Best School in Maharajganj, Top School in Karmaha Dhani Maharajganj, Best English Medium School in Maharajganj, MPC International Public School Karmaha Dhani, Best Primary School in Maharajganj, Education With Ethics Maharajganj",
  siteUrl: "https://brightstaracademy.in",
  image: "https://brightstaracademy.in/logo.png"
};

const SEO = ({
  title = defaultSEO.title,
  description = defaultSEO.description,
  keywords = defaultSEO.keywords,
  path = "",
  image = defaultSEO.image,
  type = "website"
}) => {
  const currentUrl = `${defaultSEO.siteUrl}${path}`;

  const jsonLdSchema = {
    "@context": "https://schema.org",
    "@type": "School",
    "name": "MPC International Public School",
    "alternateName": ["MPC International", "MPC International Public School"],
    "url": defaultSEO.siteUrl,
    "logo": defaultSEO.image,
    "image": defaultSEO.image,
    "description": description,
    "hasCredential": "Government Recognised School",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Karmaha Dhani",
      "addressLocality": "District Maharajganj",
      "addressRegion": "Uttar Pradesh",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "29.7745",
      "longitude": "78.0264"
    },
    "telephone": ["+91827981XXXX"],
    "email": "mpcpublicschool@gmail.com",
    "sameAs": [
      "https://facebook.com",
      "https://instagram.com",
      "https://youtube.com/@ksaschoolactivities?si=rcE8fDWbnVdrqLlV",
      "https://www.linkedin.com/company/bright-star-academy"
    ]
  };

  return (
    <Helmet>
      {/* Standard Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={currentUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="MPC International Public School" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:image" content={image} />

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Structured Data JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify(jsonLdSchema)}
      </script>
    </Helmet>
  );
};

export default SEO;
