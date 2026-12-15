import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Outfit, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SpotlightAndScroll from "@/components/SpotlightAndScroll/SpotlightAndScroll";
import SiteShell from "@/components/Layout/SiteShell";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0D0C12",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  title: {
    default: "Debajyoti Dutta — Senior Full Stack & Cloud Engineer",
    template: "%s | Debajyoti Dutta",
  },
  description:
    "Official website of Debajyoti Dutta (debajyotidutta.com) — Senior Full Stack & Cloud Engineer (5+ yrs) in MERN, PERN, React Native, AWS & Azure.",
  keywords: [
    "Debajyoti Dutta",
    "debajyotidutta",
    "debajyotidutta.com",
    "Debajyoti Dutta Software Engineer",
    "Debajyoti Dutta Bangalore",
    "Senior Full Stack Developer",
    "Full Stack Developer Bangalore",
    "MERN Stack Developer",
    "PERN Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "React Native Developer",
    "Python Developer",
    "Rust Developer",
    "Azure DevOps Engineer Expert AZ-400",
    "Azure Developer Associate AZ-204",
    "AWS",
    "Google Cloud Platform",
    "Docker",
    "Docker Compose",
    "Nginx",
    "PostgreSQL",
    "MongoDB",
    "Express.js",
    "Redux Toolkit",
    "Microservices",
  ],
  authors: [{ name: "Debajyoti Dutta", url: "https://debajyotidutta.com/" }],
  creator: "Debajyoti Dutta",
  publisher: "Debajyoti Dutta",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "profile",
    firstName: "Debajyoti",
    lastName: "Dutta",
    username: "debajyoti1",
    gender: "male",
    url: "https://debajyotidutta.com/",
    title: "Debajyoti Dutta — Senior Full Stack & Cloud Engineer",
    description:
      "5+ years building scalable full-stack web, mobile, and cloud systems serving 50K+ users. Reduced API latency by ~50%. 3x Microsoft Azure Certified.",
    siteName: "Debajyoti Dutta",
    locale: "en_US",
    alternateLocale: "en_IN",
    images: [
      {
        url: "https://debajyotidutta.com/images/og-debajyoti-dutta.webp",
        alt: "Debajyoti Dutta — Senior Full Stack Developer & Cloud Engineer (debajyotidutta.com)",
        width: 1200,
        height: 630,
        type: "image/webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Debajyoti Dutta — Senior Full Stack & Cloud Engineer",
    description:
      "5+ years building full-stack MERN/PERN systems, React Native apps & cloud infrastructure. ~50% API latency reduction. 3x Azure Certified.",
    images: [
      {
        url: "https://debajyotidutta.com/images/og-debajyoti-dutta.webp",
        alt: "Debajyoti Dutta — Senior Full Stack Developer & Cloud Engineer (debajyotidutta.com)",
      },
    ],
  },
  alternates: {
    canonical: "https://debajyotidutta.com/",
    types: {
      "application/rss+xml": "https://debajyotidutta.com/feed.xml",
    },
  },
  category: "Technology",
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
  manifest: "/manifest.webmanifest",
  metadataBase: new URL("https://debajyotidutta.com"),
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
        "@type": "WebSite",
        "@id": "https://debajyotidutta.com/#website",
        url: "https://debajyotidutta.com/",
        name: "Debajyoti Dutta",
        alternateName: ["debajyotidutta", "Debajyoti Dutta Portfolio", "debajyotidutta.com"],
        description:
          "Official website of Debajyoti Dutta (debajyotidutta.com), Senior Full Stack Developer & Cloud Engineer specializing in MERN/PERN, React Native, Microservices, Docker, AWS, GCP, and Azure DevOps.",
        publisher: { "@id": "https://debajyotidutta.com/#person" },
        inLanguage: "en-US",
      },
      {
        "@type": "Person",
        "@id": "https://debajyotidutta.com/#person",
        name: "Debajyoti Dutta",
        alternateName: ["debajyotidutta", "Debajyoti Dutta Software Engineer", "Debajyoti1"],
        givenName: "Debajyoti",
        familyName: "Dutta",
        url: "https://debajyotidutta.com/",
        disambiguatingDescription:
          "Senior Full Stack Developer & Cloud Engineer in Bangalore, India (Kibbcom India Pvt. Ltd.), specializing in MERN/PERN, React Native, AWS, GCP, and Microsoft Azure DevOps (AZ-400) — creator of debajyotidutta.com.",
        identifier: [
          { "@type": "PropertyValue", propertyID: "handle", value: "debajyotidutta" },
          { "@type": "PropertyValue", propertyID: "domain", value: "debajyotidutta.com" },
        ],
        image: {
          "@type": "ImageObject",
          url: "https://debajyotidutta.com/images/debajyoti-dutta.webp",
          width: 960,
          height: 1050,
          caption: "Debajyoti Dutta — Senior Full Stack Developer & Cloud Engineer in Bangalore, India (MERN/PERN, Next.js, Node.js, Docker, AWS, Azure AZ-400)",
        },
        email: "mailto:debajyotidutta.50@gmail.com",
        telephone: "+91-8617603395",
        jobTitle: "Senior Full Stack Developer & Software Engineer",
        hasOccupation: {
          "@type": "Occupation",
          name: "Senior Full Stack Developer & Software Engineer",
          occupationLocation: {
            "@type": "City",
            name: "Bangalore",
          },
          skills:
            "MERN Stack, PERN Stack, React, Next.js, React Native, TypeScript, Node.js, Python, Rust, Docker, AWS, GCP, Azure DevOps",
        },
        description:
          "Senior Full Stack Developer & Software Engineer with 5+ years of experience designing, building, and scaling MERN/PERN web applications, React Native mobile apps, microservices, and cloud infrastructure on AWS, GCP, and Azure.",
        worksFor: {
          "@type": "Organization",
          name: "Kibbcom India Pvt. Ltd.",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Bangalore",
            addressRegion: "Karnataka",
            addressCountry: "IN",
          },
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "B.P. Poddar Institute of Management & Technology",
          url: "https://www.bppimt.ac.in/",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bangalore",
          addressRegion: "Karnataka",
          addressCountry: "IN",
        },
        nationality: {
          "@type": "Country",
          name: "India",
        },
        knowsLanguage: ["English", "Bengali", "Hindi"],
        knowsAbout: [
          "Full Stack Web Development",
          "MERN Stack",
          "PERN Stack",
          "JavaScript",
          "TypeScript",
          "React",
          "Next.js",
          "React Native",
          "Node.js",
          "Express.js",
          "Fastify",
          "Python",
          "Rust",
          "MongoDB",
          "PostgreSQL",
          "Docker",
          "Microsoft Azure",
          "Amazon Web Services (AWS)",
          "Google Cloud Platform (GCP)",
          "Microservices Architecture",
          "CI/CD Pipelines",
        ],
        hasCredential: [
          {
            "@type": "EducationalOccupationalCredential",
            name: "Azure DevOps Engineer Expert (AZ-400)",
            credentialCategory: "Professional Certification",
            recognizedBy: { "@type": "Organization", name: "Microsoft", url: "https://www.microsoft.com" },
            url: "https://learn.microsoft.com/api/credentials/share/en-us/DebajyotiDutta-0691/11BF394A62E6AF17?sharingId=D15F131B26E97A56",
          },
          {
            "@type": "EducationalOccupationalCredential",
            name: "Azure Developer Associate (AZ-204)",
            credentialCategory: "Professional Certification",
            recognizedBy: { "@type": "Organization", name: "Microsoft", url: "https://www.microsoft.com" },
            url: "https://learn.microsoft.com/api/credentials/share/en-us/DebajyotiDutta-0691/A09C85D5DABF928B?sharingId=D15F131B26E97A56",
          },
          {
            "@type": "EducationalOccupationalCredential",
            name: "Azure Fundamentals (AZ-900)",
            credentialCategory: "Professional Certification",
            recognizedBy: { "@type": "Organization", name: "Microsoft", url: "https://www.microsoft.com" },
            url: "https://learn.microsoft.com/api/credentials/share/en-us/DebajyotiDutta-0691/89FF0026CFC489D6?sharingId=D15F131B26E97A56",
          },
        ],
        sameAs: [
          "https://github.com/Debajyoti1",
          "https://www.linkedin.com/in/debajyoti-dutta/",
          "https://stackoverflow.com/users/13708034/debajyoti-dutta",
          "https://gravatar.com/debajyotidon",
          "https://www.facebook.com/debajyoti.dutta.1/",
          "https://www.hackerrank.com/profile/debajyotidutta_2",
          "https://leetcode.com/u/debajyoti1/",
          "https://www.codechef.com/users/debajyotidutta",
          "https://www.geeksforgeeks.org/profile/debajyotidutta",
          "https://file.debajyotidutta.com/",
          "https://fileudbe.debajyotidutta.com/",
          "https://ht.debajyotidutta.com/",
          "https://url.debajyotidutta.com/",
        ],
      },
    ],
  };

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${outfit.variable} ${spaceGrotesk.variable}`}
    >
      <head>
        <meta name="color-scheme" content="dark" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <SpotlightAndScroll />
        <SiteShell>{children}</SiteShell>

        <Script id="google-gtag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-NGL372MV"
          strategy="afterInteractive"
        />
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "zm89r5xznl");`}
        </Script>
      </body>
    </html>
  );
}
