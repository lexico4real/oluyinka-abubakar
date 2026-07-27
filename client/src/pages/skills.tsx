import { Helmet } from 'react-helmet-async';
import Navigation from '@/components/layout/navigation';
import Footer from '@/components/layout/footer';
import Skills from '@/components/sections/skills';

export default function SkillsPage() {
  return (
    <div className='min-h-screen bg-background'>
      <Helmet>
        <title>
          Technical Skills - Oluyinka Abubakar | Engineering Lead · MTN Nigeria
        </title>
        <meta
          name='description'
          content="Comprehensive overview of Oluyinka Abubakar's technical expertise including JavaScript/TypeScript, Python, React, Node.js, AWS, Docker, and cloud infrastructure."
        />
        <meta
          property='og:title'
          content='Technical Skills - Oluyinka Abubakar'
        />
        <meta
          property='og:description'
          content='Expert-level proficiency in modern web development technologies, cloud platforms, and infrastructure automation tools.'
        />
        <meta property='og:type' content='website' />
        <meta property='og:url' content='/skills' />
        <link rel='canonical' href='/skills' />
      </Helmet>
      <Navigation />
      <main className='pt-16'>
        <Skills />
      </main>
      <Footer />
    </div>
  );
}
