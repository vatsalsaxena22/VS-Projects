export const SITE_URL = "https://vsprojects.vercel.app";
export const OG_IMAGE = `${SITE_URL}/og.png`;
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

const person = {
  "@type": "Person",
  name: "Vatsal Saxena",
  url: "https://vatsalsaxena22.github.io/",
  jobTitle: "Full-Stack Developer",
  sameAs: [
    "https://github.com/vatsalsaxena22",
    "https://www.linkedin.com/in/vatsalsaxena/",
  ],
};

export const seoPages = {
  home: {
    path: "/",
    title: "VS Projects | Web Development Projects by Vatsal Saxena",
    description:
      "Explore web applications and experiments by Vatsal Saxena, a full-stack developer building practical digital products with modern web technologies.",
    socialDescription:
      "Web apps, experiments, and digital products built by Vatsal Saxena, a full-stack developer.",
    fallbackHtml:
      `<main><h1>Ideas, experiments &amp; products.</h1><p>I'm Vatsal Saxena, a full-stack developer. Explore a collection of web applications, learning experiments, and digital products built with modern web technologies.</p><h2>Selected web development projects</h2><p>Browse personal projects, experiments, and practical applications built from idea to launch.</p><p><a href="/projects">Explore all projects</a> · <a href="/about">About Vatsal</a> · <a href="/contact">Get in touch</a></p></main>`,
    structuredData: {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "VS Projects",
      url: `${SITE_URL}/`,
      description:
        "A collection of web development projects, experiments, and digital products by Vatsal Saxena.",
      creator: person,
    },
  },
  projects: {
    path: "/projects",
    title: "Web Development Projects | VS Projects",
    description:
      "Browse web development projects by Vatsal Saxena, including React apps, websites, learning projects, and full-stack experiments.",
    socialDescription:
      "Explore React apps, websites, learning projects, and full-stack experiments by Vatsal Saxena.",
    fallbackHtml:
      `<main><h1>Web development projects</h1><p>Browse projects by Vatsal Saxena, a full-stack developer. This collection includes React apps, websites, learning projects, and full-stack experiments.</p><h2>Featured projects</h2><ul><li>FreeBizKit — business tools in one place</li><li>PHP MasterQuest — project-based PHP and MySQL learning</li><li>JavaScript Quiz App — an interactive browser quiz</li></ul><p><a href="/about">Learn about Vatsal</a> · <a href="/contact">Discuss a project</a></p></main>`,
    structuredData: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Web Development Projects by Vatsal Saxena",
      url: `${SITE_URL}/projects`,
      description:
        "A collection of React applications, websites, learning projects, and full-stack experiments.",
      isPartOf: { "@type": "WebSite", name: "VS Projects", url: `${SITE_URL}/` },
      about: person,
    },
  },
  about: {
    path: "/about",
    title: "About Vatsal Saxena | Full-Stack Developer",
    description:
      "Meet Vatsal Saxena, a full-stack developer building responsive web experiences, APIs, and production-ready applications with modern technologies.",
    socialDescription:
      "Meet Vatsal Saxena, a full-stack developer creating responsive web experiences, APIs, and digital products.",
    fallbackHtml:
      `<main><h1>About Vatsal Saxena</h1><p>I'm a full-stack developer who turns ideas into practical digital products. My work spans responsive frontend experiences, backend systems, APIs, databases, and deployment.</p><h2>Technology toolkit</h2><p>HTML, CSS, JavaScript, React, Node.js, Express, PHP, MySQL, MongoDB, and modern web tools.</p><p><a href="/projects">Browse my projects</a> · <a href="/contact">Contact me about a collaboration</a></p></main>`,
    structuredData: {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: "About Vatsal Saxena",
      url: `${SITE_URL}/about`,
      description:
        "Learn about Vatsal Saxena's full-stack development work and technology toolkit.",
      mainEntity: person,
      isPartOf: { "@type": "WebSite", name: "VS Projects", url: `${SITE_URL}/` },
    },
  },
  contact: {
    path: "/contact",
    title: "Contact Vatsal Saxena | Web Development",
    description:
      "Contact Vatsal Saxena to discuss freelance web development, full-stack projects, frontend work, or a product collaboration.",
    socialDescription:
      "Get in touch with Vatsal Saxena about freelance web development, full-stack projects, or collaborations.",
    fallbackHtml:
      `<main><h1>Contact Vatsal Saxena</h1><p>Have a project idea, freelance opportunity, or product collaboration in mind? Get in touch to discuss web development, frontend interfaces, or full-stack applications.</p><h2>Available for</h2><ul><li>Freelance projects</li><li>Full-stack and frontend development</li><li>Startup and product collaborations</li></ul><p><a href="/projects">Explore recent projects</a> · <a href="/about">About Vatsal</a></p></main>`,
    structuredData: {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: "Contact Vatsal Saxena",
      url: `${SITE_URL}/contact`,
      description:
        "Get in touch with Vatsal Saxena about web development projects and collaborations.",
      mainEntity: person,
      isPartOf: { "@type": "WebSite", name: "VS Projects", url: `${SITE_URL}/` },
    },
  },
  notFound: {
    path: null,
    title: "Page Not Found | VS Projects",
    description:
      "The page you are looking for could not be found. Browse Vatsal Saxena’s web development projects.",
    socialDescription:
      "Page not found. Return to VS Projects to browse web development projects by Vatsal Saxena.",
    fallbackHtml:
      `<main><h1>Page not found</h1><p>The page you are looking for could not be found.</p><p><a href="/">Visit VS Projects</a></p></main>`,
    noIndex: true,
  },
};
