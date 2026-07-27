import { Helmet } from 'react-helmet-async';
import Navigation from '@/components/layout/navigation';
import Footer from '@/components/layout/footer';
import Projects from '@/components/sections/projects';

export default function ProjectsPage() {
  return (
    <div className='min-h-screen bg-background'>
      <Helmet>
        <title>
          Featured Projects - Oluyinka Abubakar | Engineering Lead · MTN Nigeria
        </title>
        <meta
          name='description'
          content="Discover Oluyinka Abubakar's portfolio of innovative projects including e-commerce analytics platforms, distributed payment systems, and DevOps automation suites."
        />
        <meta
          property='og:title'
          content='Featured Projects - Oluyinka Abubakar'
        />
        <meta
          property='og:description'
          content='Portfolio showcasing expertise in web applications, API development, infrastructure automation, and open-source contributions.'
        />
        <meta property='og:type' content='website' />
        <meta property='og:url' content='/projects' />
        <link rel='canonical' href='/projects' />
      </Helmet>
      <Navigation />
      <main className='pt-16'>
        <Projects />
      </main>
      <Footer />
    </div>
  );
}
