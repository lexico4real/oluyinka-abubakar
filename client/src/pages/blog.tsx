import { Helmet } from "react-helmet-async";
import Navigation from "@/components/layout/navigation";
import Footer from "@/components/layout/footer";
import Blog from "@/components/sections/blog";

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Technical Blog - Alex Chen | Lead Software Engineer</title>
        <meta name="description" content="Read Alex Chen's insights on software engineering, leadership, microservices architecture, React performance, and team management best practices." />
        <meta property="og:title" content="Technical Blog - Alex Chen" />
        <meta property="og:description" content="Expert insights on building resilient microservices, leading high-performance teams, and React optimization techniques." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="/blog" />
        <link rel="canonical" href="/blog" />
      </Helmet>
      <Navigation />
      <main className="pt-16">
        <Blog />
      </main>
      <Footer />
    </div>
  );
}