import { Helmet } from 'react-helmet-async';
import Navigation from '@/components/layout/navigation';
import Footer from '@/components/layout/footer';
import Experience from '@/components/sections/experience';

export default function ExperiencePage() {
  return (
    <div className='min-h-screen bg-background'>
      <Helmet>
        <title>
          Professional Experience - Oluyinka Abubakar | Engineering Lead · MTN
          Nigeria
        </title>
        <meta
          name='description'
          content="Explore Oluyinka Abubakar's professional journey through technical leadership roles at TechCorp Solutions, InnovateTech Inc., and StartupFlow. 8+ years of building scalable systems."
        />
        <meta
          property='og:title'
          content='Professional Experience - Oluyinka Abubakar'
        />
        <meta
          property='og:description'
          content='Technical leadership journey spanning distributed systems, team management, and system architecture across multiple high-growth companies.'
        />
        <meta property='og:type' content='website' />
        <meta property='og:url' content='/experience' />
        <link rel='canonical' href='/experience' />
      </Helmet>
      <Navigation />
      <main className='pt-16'>
        <Experience />
      </main>
      <Footer />
    </div>
  );
}
