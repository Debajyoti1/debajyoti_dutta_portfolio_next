import type { Metadata, Viewport } from "next";
import "./globals.css";
import SpotlightAndScroll from "@/components/SpotlightAndScroll/SpotlightAndScroll";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0284c7" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export const metadata: Metadata = {
  title: {
    default: "Debajyoti Dutta | Full Stack Developer & Software Engineer",
    template: "%s | Debajyoti Dutta - Full Stack Developer",
  },
  description:
    "Debajyoti Dutta is a Full Stack Developer and Software Engineer with 5+ years of experience building scalable MERN Stack applications. Expert in React, Node.js, Python, Docker, Azure DevOps, and Cloud Architecture. Based in Bangalore, India. Certified Azure DevOps Engineer Expert (AZ-400) and Azure Developer Associate (AZ-204).",
  keywords: [
    "Debajyoti Dutta",
    "Full Stack Developer",
    "Software Engineer",
    "Full Stack Software Engineer",
    "Debajyoti Dutta Full Stack Developer",
    "MERN Stack Developer",
    "React Developer",
    "Node.js Developer",
    "Full Stack Developer Bangalore",
    "Software Engineer Bangalore",
    "React Developer Bangalore",
    "NodeJS Developer Bangalore",
    "MERN Stack Developer Bangalore",
    "Full Stack Web Developer India",
    "React Native Developer",
    "Python Developer",
    "Azure DevOps Engineer",
    "Cloud Architect",
    "Full Stack JavaScript Developer",
    "Backend Developer",
    "Frontend Developer",
    "DevOps Engineer",
    "Microservices Developer",
    "Docker Developer",
    "MongoDB Developer",
    "PostgreSQL Developer",
    "TypeScript Developer",
    "REST API Developer",
    "Full Stack Engineer India",
  ],
  authors: [{ name: "Debajyoti Dutta", url: "https://debajyotidutta.com" }],
  creator: "Debajyoti Dutta",
  openGraph: {
    type: "profile",
    firstName: "Debajyoti",
    lastName: "Dutta",
    username: "debajyoti1",
    gender: "male",
    url: "https://debajyotidutta.com/",
    title: "Debajyoti Dutta | Full Stack Developer & Software Engineer",
    description:
      "Explore the software engineering portfolio of Debajyoti Dutta, specializing in scalable React/Node web apps, mobile development, and modern cloud deployment architectures.",
    siteName: "Debajyoti Dutta Portfolio",
    locale: "en_US",
    alternateLocale: "en_IN",
    images: [
      {
        url: "https://debajyotidutta.com/images/debajyoti-dutta.webp",
        alt: "Debajyoti Dutta - Full Stack Developer",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Debajyoti Dutta | Full Stack Developer & Software Engineer",
    description: "Explore the professional portfolio of Debajyoti Dutta — Full Stack Developer and Software Engineer. MERN Stack, React Native, Python, DevOps, and Cloud Architecture projects and experience.",
    images: ["https://debajyotidutta.com/images/debajyoti-dutta.webp"],
  },
  alternates: {
    canonical: "https://debajyotidutta.com/",
  },
  category: "Portfolio",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // verification: {
  //   google: "YOUR_GSC_VERIFICATION_CODE", // Replace with your Google Search Console verification code
  //   bing: "YOUR_BING_VERIFICATION_CODE", // Replace with your Bing Webmaster verification code
  // },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  metadataBase: "https://debajyotidutta.com",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://debajyotidutta.com/#breadcrumb",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://debajyotidutta.com/"
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "About",
            item: "https://debajyotidutta.com/#about"
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Experience",
            item: "https://debajyotidutta.com/#experience"
          },
          {
            "@type": "ListItem",
            position: 4,
            name: "Projects",
            item: "https://debajyotidutta.com/#projects"
          }
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://debajyotidutta.com/#website",
        url: "https://debajyotidutta.com/",
        name: "Debajyoti Dutta Portfolio",
        description:
          "Professional developer portfolio of Debajyoti Dutta, Full Stack Developer and Software Engineer.",
        publisher: {
          "@id": "https://debajyotidutta.com/#person",
        },
        inLanguage: "en-US",
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            "url-template": "https://debajyotidutta.com/?s={search_term_string}",
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "ProfilePage",
        "@id": "https://debajyotidutta.com/#profilepage",
        url: "https://debajyotidutta.com/",
        name: "Debajyoti Dutta Professional Profile",
        description:
          "Full Stack Developer specializing in MERN Stack, Python, Javascript, NodeJS, Express, React, React Native, and DevOps automation.",
        isPartOf: {
          "@id": "https://debajyotidutta.com/#website",
        },
        mainEntity: {
          "@id": "https://debajyotidutta.com/#person",
        },
        about: {
          "@id": "https://debajyotidutta.com/#person",
        },
        inLanguage: "en-US",
      },
      {
        "@type": "Person",
        "@id": "https://debajyotidutta.com/#person",
        name: "Debajyoti Dutta",
        url: "https://debajyotidutta.com/",
        image: "https://debajyotidutta.com/images/debajyoti-dutta.webp",
        jobTitle: "Full Stack Developer & Software Engineer",
        worksFor: {
          "@type": "Organization",
          name: "Kibbcom India Pvt. Ltd.",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Bangalore",
            addressRegion: "Karnataka",
            addressCountry: "IN",
          }
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "B.P. Poddar Institute of Management & Technology",
          url: "http://www.bppimt.ac.in/"
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bangalore",
          addressRegion: "Karnataka",
          addressCountry: "IN",
        },
        knowsAbout: [
          "https://en.wikipedia.org/wiki/JavaScript",
          "https://en.wikipedia.org/wiki/TypeScript",
          "https://en.wikipedia.org/wiki/React_(software)",
          "https://en.wikipedia.org/wiki/Node.js",
          "https://en.wikipedia.org/wiki/Express.js",
          "https://en.wikipedia.org/wiki/MongoDB",
          "https://en.wikipedia.org/wiki/PostgreSQL",
          "https://en.wikipedia.org/wiki/Google_Cloud_Platform",
          "https://en.wikipedia.org/wiki/Python_(programming_language)",
          "https://en.wikipedia.org/wiki/Docker_(software)",
          "https://en.wikipedia.org/wiki/Firebase",
          "https://en.wikipedia.org/wiki/DevOps",
          "https://en.wikipedia.org/wiki/Representational_state_transfer",
          "https://en.wikipedia.org/wiki/React_Native",
          "https://en.wikipedia.org/wiki/Microsoft_Azure",
          "https://en.wikipedia.org/wiki/Microservices",
          "JavaScript",
          "TypeScript",
          "React",
          "Node.js",
          "Express.js",
          "MongoDB",
          "PostgreSQL",
          "Google Cloud Platform",
          "Python",
          "Docker",
          "Firebase",
          "DevOps",
          "REST API",
          "React Native",
          "Azure",
          "Microservices",
          "MERN Stack"
        ],
        hasOccupation: [
          {
            "@type": "Occupation",
            name: "Full Stack Developer",
            occupationLocation: {
              "@type": "City",
              name: "Bangalore",
            },
            skills: [
              "React Web Development",
              "React Native Development",
              "Backend Development",
              "Node.js Express.js",
              "REST API Design",
              "Cloud Architecture",
              "DevOps Automation",
              "Microservices",
              "Python Development",
              "Docker Containerization",
              "Firebase Integration",
              "PostgreSQL Administration",
              "MongoDB Schema Design",
              "Azure DevOps CI/CD Pipelines",
            ],
          },
        ],
        sameAs: [
          "https://github.com/Debajyoti1",
          "https://www.linkedin.com/in/debajyoti-dutta/",
          "https://www.facebook.com/debajyoti.dutta.1/",
          "https://www.hackerrank.com/profile/debajyotidutta_2",
          "https://leetcode.com/u/debajyoti1/"
        ],
        hasCredential: [
          {
            "@type": "EducationalOccupationalCredential",
            name: "Azure DevOps Engineer Expert (AZ-400)",
            recognizedBy: { 
              "@type": "Organization", 
              name: "Microsoft",
              url: "https://www.microsoft.com"
            },
            credentialCategory: "Professional Certification",
            url: "https://learn.microsoft.com/api/credentials/share/en-us/DebajyotiDutta-0691/11BF394A62E6AF17"
          },
          {
            "@type": "EducationalOccupationalCredential",
            name: "Azure Developer Associate (AZ-204)",
            recognizedBy: { 
              "@type": "Organization", 
              name: "Microsoft",
              url: "https://www.microsoft.com"
            },
            credentialCategory: "Professional Certification",
            url: "https://learn.microsoft.com/api/credentials/share/en-us/DebajyotiDutta-0691/A09C85D5DABF928B"
          },
          {
            "@type": "EducationalOccupationalCredential",
            name: "Azure Fundamentals (AZ-900)",
            recognizedBy: { 
              "@type": "Organization", 
              name: "Microsoft",
              url: "https://www.microsoft.com"
            },
            credentialCategory: "Professional Certification",
            url: "https://learn.microsoft.com/api/credentials/share/en-us/DebajyotiDutta-0691/89FF0026CFC489D6"
          },
        ],
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <link rel="dns-prefetch" href="https://en.wikipedia.org" />
        <link rel="dns-prefetch" href="https://learn.microsoft.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <SpotlightAndScroll />
        {children}
      </body>
    </html>
  );
}
