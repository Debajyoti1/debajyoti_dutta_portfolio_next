'use client';

import dynamic from 'next/dynamic';
import Navbar from "@/components/NavBar/Navbar";
import Hero from "@/components/Hero/Hero";
import { portfolioData } from "@/data/data";

// For static export, dynamic imports with ssr: true pre-render everything to HTML
// This creates a single-page app with hash navigation (#about, #skills, etc.)
// All content is bundled into the output HTML, CSS, and JS files
const About = dynamic(() => import('@/components/About/About'), { ssr: true });
const Skills = dynamic(() => import('@/components/Skills/Skills'), { ssr: true });
const Experience = dynamic(() => import('@/components/Experience/Experience'), { ssr: true });
const Education = dynamic(() => import('@/components/Education/Education'), { ssr: true });
const Projects = dynamic(() => import('@/components/Projects/Projects'), { ssr: true });
const Certifications = dynamic(() => import('@/components/Certifications/Certifications'), { ssr: true });
const Contact = dynamic(() => import('@/components/Contact/Contact'), { ssr: true });

// These exports are not needed in client components for static export
// The page is pre-rendered to HTML during build time
// All SEO metadata is in layout.tsx

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero
        name={portfolioData.about.name}
        title={portfolioData.about.title}
        subtitle={portfolioData.about.subtitle}
        resumeUrl={portfolioData.about.resumeUrl}
      />
      {/* Below-fold components lazy loaded for better TTI */}
      <About
        description={portfolioData.about.description}
        image={portfolioData.about.image}
      />
      <Skills skills={portfolioData.skills} />
      <Experience experience={portfolioData.experience} />
      <Education education={portfolioData.education} />
      <Certifications certifications={portfolioData.certifications} />
      <Projects projects={portfolioData.projects} />
      <Contact
        address={portfolioData.contact.address}
        socials={portfolioData.contact.socials}
      />
    </main>
  );
}
