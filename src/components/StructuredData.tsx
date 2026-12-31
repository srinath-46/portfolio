import { PROFILE } from "@/data/resume";

const SITE_URL = "https://lsrinath46.is-a.dev";

export default function StructuredData() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: PROFILE.name,
    url: SITE_URL,
    image: `${SITE_URL}/images/headshot.png`,
    email: `mailto:${PROFILE.email}`,
    jobTitle: PROFILE.role,
    description: PROFILE.heroBio,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Agni College of Technology",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Chennai",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
    },
    knowsAbout: [
      "Cybersecurity",
      "Software Development",
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning",
      "Internet of Things (IoT)",
      "Python",
      "React",
      "Next.js",
      "FastAPI",
      "Flask",
      "XGBoost",
    ],
    sameAs: [SITE_URL, PROFILE.linkedin, PROFILE.github],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: `${PROFILE.name} — Portfolio`,
    description:
      "Official portfolio of Srinath L, Cybersecurity, AI/ML & Full Stack Developer.",
    publisher: {
      "@id": `${SITE_URL}/#person`,
    },
    inLanguage: "en-IN",
  };

  const profilePageSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/#profilepage`,
    url: SITE_URL,
    name: `${PROFILE.name} — Cybersecurity, AI/ML & Full Stack Developer`,
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    mainEntity: {
      "@id": `${SITE_URL}/#person`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
      />
    </>
  );
}
