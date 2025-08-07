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
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Alex Chen - Lead Software Engineer | Portfolio</title>
        <meta name="description" content="Lead Software Engineer specializing in distributed systems, team leadership, and innovative solutions. 8+ years of experience building scalable applications serving millions of users." />
        <meta name="keywords" content="software engineer, lead engineer, distributed systems, team leadership, React, Node.js, AWS, system architecture" />
        <meta property="og:title" content="Alex Chen - Lead Software Engineer" />
        <meta property="og:description" content="Lead Software Engineer specializing in distributed systems, team leadership, and innovative solutions." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="/" />
        <meta property="og:image" content="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Alex Chen - Lead Software Engineer" />
        <meta name="twitter:description" content="Lead Software Engineer specializing in distributed systems, team leadership, and innovative solutions." />
        <meta name="twitter:image" content="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=630" />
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
