import { useEffect } from 'react';
import { Helmet } from "react-helmet-async";
import Navigation from "@/components/layout/navigation";
import Footer from "@/components/layout/footer";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Experience from "@/components/sections/experience";
import Projects from "@/components/sections/projects";
import Leadership from "@/components/sections/leadership";
import Skills from "@/components/sections/skills";
import Blog from "@/components/sections/blog";
import Testimonials from "@/components/sections/testimonials";
import Contact from "@/components/sections/contact";

export default function Home() {
  const startYear = 2009;
  const currentYear = new Date().getFullYear();
  const yearsOfExperience = currentYear - startYear;

  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash;

      const timer = setTimeout(() => {
        const element = document.querySelector(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);

      return () => clearTimeout(timer);
    }
  }, []);
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Oluyinka Abubakar - Engineering Lead | MTN Nigeria</title>
        <meta name="description" content={`Engineering Lead at MTN Nigeria with ${yearsOfExperience} years of experience in distributed systems, team leadership, and innovative engineering solutions across Africa's largest telecom network.`} />
        <meta name="keywords" content="engineering lead, MTN Nigeria, distributed systems, team leadership, software engineering, telecommunications, system architecture" />
        <meta property="og:title" content="Oluyinka Abubakar - Engineering Lead | MTN Nigeria" />
        <meta property="og:description" content={`Engineering Lead at MTN Nigeria with ${yearsOfExperience} years of experience building scalable systems and leading high-performing teams.`} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="/" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Oluyinka Abubakar - Engineering Lead | MTN Nigeria" />
        <meta name="twitter:description" content={`Engineering Lead at MTN Nigeria with ${yearsOfExperience} years of experience building scalable systems and leading high-performing teams.`} />
        <link rel="canonical" href="/" />
      </Helmet>
      <Navigation />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Leadership />
        <Skills />
        <Blog />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
