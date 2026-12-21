import Head from "next/head";
import React from "react";
import { company, seo } from "../../constants/site";

// `page` is a key of seo.pages in constants/site.js.
// Extra tags for a single page can be passed as children.
const Seo = ({ page, children }) => {
  const {
    name,
    title = `${name} | ${seo.siteTitle}`,
    description = `${name} Rekit Financial ${company.tagline}`,
  } = seo.pages[page];

  return (
    <Head>
      <title>{title}</title>
      <meta charSet="UTF-8" />
      <meta name="description" content={description} />
      <meta name="keywords" content={seo.keywords} />
      <meta property="og:site_name" content={seo.siteName} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={company.url} />
      <meta property="og:image" content={seo.image} />
      <meta property="og:description" content={description} />
      <meta property="og:title" content={title} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <link rel="icon" href={seo.favicon} />
      {children}
    </Head>
  );
};

export default Seo;
