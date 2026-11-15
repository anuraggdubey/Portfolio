/**
 * Single source of truth for SEO. Used by:
 *  - src/components/Seo.tsx          (runtime <head> updates + JSON-LD)
 *  - scripts/generate-seo.mjs        (build-time prerendered <head> per route, sitemap, robots)
 *
 * Goal: own the queries "Anurag" and "Anurag Dubey", so every title, description, heading,
 * schema.org entity and link on the site names the person first.
 */

export const siteConfig = {
  siteName: "Anurag Dubey",
  alternateNames: ["Anurag", "Anurag Dubey Portfolio", "anuraggdubey"],
  // The apex domain redirects to www on Vercel, so www is the canonical host.
  siteUrl: "https://www.anuragdubey.space",
  locale: "en_US",
  type: "website",
  author: "Anurag Dubey",
  jobTitle: "Full-Stack Developer & Blockchain Engineer",
  location: { city: "Mumbai", region: "Maharashtra", country: "IN" },
  twitterHandle: "@anuraggdubeyy",
  image: "/og-image.png",
  imageAlt: "Anurag Dubey, full-stack developer and blockchain engineer from Mumbai, India",
  // Add the token Google Search Console / Bing Webmaster gives you to turn these on.
  verification: { google: "", bing: "" },
  social: {
    github: "https://github.com/anuraggdubey",
    linkedin: "https://in.linkedin.com/in/anurag-dubey-407435349",
    x: "https://x.com/anuraggdubeyy",
    instagram: "https://instagram.com/anuragdubeyyyy",
    telegram: "https://t.me/anuraggdubey"
  },
  knowsAbout: [
    "Full-stack development",
    "Blockchain engineering",
    "Smart contracts",
    "Solidity",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Stellar",
    "Soroban",
    "Monad",
    "AI agents",
    "Fintech"
  ],
  keywords: [
    "Anurag Dubey",
    "Anurag",
    "Anurag Dubey portfolio",
    "Anurag Dubey developer",
    "Anurag Dubey TapPay",
    "anuraggdubey"
  ]
};

export const defaultTitle = "Anurag Dubey | Full-Stack Developer & Blockchain Engineer";
export const defaultDescription =
  "Anurag Dubey is a full-stack developer and blockchain engineer from Mumbai, India, and the founder of TapPay. Explore Anurag's projects, wins and experience.";

export const siteRoutes = [
  {
    path: "/",
    name: "Home",
    title: defaultTitle,
    description: defaultDescription,
    heading: "Anurag Dubey",
    summary:
      "Anurag Dubey is a full-stack developer and blockchain engineer from Mumbai, India. Founder of TapPay, top 2 of 5,000+ developers in the Stellar Developers Program, and winner at Syndicate by Maximor and Monad Blitz Mumbai.",
    changefreq: "weekly",
    priority: 1
  },
  {
    path: "/about",
    name: "About",
    title: "About Anurag Dubey | Developer, Founder of TapPay",
    description:
      "About Anurag Dubey: full-stack developer, blockchain engineer and founder of TapPay. Experience, education, hackathon wins and the Stellar Developers Program.",
    heading: "About Anurag Dubey",
    summary:
      "Anurag Dubey studies Computer Science at Mumbai University, builds full-stack and blockchain products, and contributes to open source. Experience includes the Stellar Developers Program, HUDL and RumiCare.",
    changefreq: "monthly",
    priority: 0.8
  },
  {
    path: "/projects",
    name: "Projects",
    title: "Projects by Anurag Dubey | TapPay, Verity, NovaDEX & more",
    description:
      "Projects built by Anurag Dubey: TapPay, Verity, NovaDEX, Covenant, UrPilot, Execra and more across fintech, AI agents and blockchain.",
    heading: "Projects by Anurag Dubey",
    summary:
      "Selected projects by Anurag Dubey: TapPay (contactless crypto payments), Verity (merge gate for AI finance agents), NovaDEX (Stellar swap router), Covenant, UrPilot and Execra.",
    changefreq: "weekly",
    priority: 0.9
  },
  {
    path: "/clicks",
    name: "Clicks",
    title: "Clicks | Anurag Dubey's Pinterest Picks & Photography",
    description:
      "Photography and Pinterest picks curated by Anurag Dubey: design inspiration, aesthetics and everyday visuals.",
    heading: "Clicks by Anurag Dubey",
    summary: "Photography and visual inspiration saved and shot by Anurag Dubey.",
    changefreq: "monthly",
    priority: 0.5
  },
  {
    path: "/contact",
    name: "Contact",
    title: "Contact Anurag Dubey | Let's Cook",
    description:
      "Contact Anurag Dubey for collaborations, ideas or just a hey. Mostly available on X (Twitter) and Telegram.",
    heading: "Contact Anurag Dubey",
    summary:
      "Get in touch with Anurag Dubey. Mostly available on X (Twitter) and Telegram, also on LinkedIn, GitHub and email.",
    changefreq: "monthly",
    priority: 0.7
  }
];

export const absoluteUrl = (value = "/") => new URL(value, siteConfig.siteUrl).toString();

const personId = `${siteConfig.siteUrl}/#person`;
const websiteId = `${siteConfig.siteUrl}/#website`;

/** schema.org graph for a route: Person, WebSite, page type, breadcrumbs, and TapPay on the home page. */
export const buildJsonLd = (route) => {
  const url = absoluteUrl(route.path);
  const sameAs = Object.values(siteConfig.social);

  const person = {
    "@type": "Person",
    "@id": personId,
    name: siteConfig.siteName,
    givenName: "Anurag",
    familyName: "Dubey",
    alternateName: siteConfig.alternateNames,
    url: siteConfig.siteUrl + "/",
    image: absoluteUrl(siteConfig.image),
    jobTitle: siteConfig.jobTitle,
    description: defaultDescription,
    nationality: { "@type": "Country", name: "India" },
    homeLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: siteConfig.location.city,
        addressRegion: siteConfig.location.region,
        addressCountry: siteConfig.location.country
      }
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Rizvi College of Arts, Science & Commerce, University of Mumbai"
    },
    knowsAbout: siteConfig.knowsAbout,
    sameAs,
    mainEntityOfPage: { "@id": `${siteConfig.siteUrl}/#profile` }
  };

  const website = {
    "@type": "WebSite",
    "@id": websiteId,
    url: siteConfig.siteUrl + "/",
    name: siteConfig.siteName,
    alternateName: siteConfig.alternateNames,
    description: defaultDescription,
    inLanguage: "en",
    publisher: { "@id": personId },
    author: { "@id": personId }
  };

  const isHome = route.path === "/";
  const page = {
    "@type": isHome ? "ProfilePage" : "WebPage",
    "@id": isHome ? `${siteConfig.siteUrl}/#profile` : `${url}#webpage`,
    url,
    name: route.title,
    description: route.description,
    inLanguage: "en",
    isPartOf: { "@id": websiteId },
    about: { "@id": personId },
    primaryImageOfPage: { "@type": "ImageObject", url: absoluteUrl(siteConfig.image) },
    ...(isHome ? { mainEntity: { "@id": personId } } : {})
  };

  const graph = [person, website, page];

  if (!isHome) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Anurag Dubey", item: siteConfig.siteUrl + "/" },
        { "@type": "ListItem", position: 2, name: route.name, item: url }
      ]
    });
  }

  if (isHome) {
    graph.push({
      "@type": "SoftwareApplication",
      "@id": `${siteConfig.siteUrl}/#tappay`,
      name: "TapPay",
      url: "https://tapxpay.vercel.app/",
      applicationCategory: "FinanceApplication",
      operatingSystem: "Android",
      description:
        "Multi-chain contactless payments. Tap two phones over NFC or send to an @username and settle on-chain in about a second. Founded by Anurag Dubey.",
      author: { "@id": personId },
      creator: { "@id": personId },
      sameAs: ["https://github.com/anuraggdubey/Tap-Pay"]
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
};
