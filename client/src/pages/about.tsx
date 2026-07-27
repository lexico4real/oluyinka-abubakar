import { Helmet } from 'react-helmet-async';
import Navigation from '@/components/layout/navigation';
import Footer from '@/components/layout/footer';
import About from '@/components/sections/about';

export default function AboutPage() {
  return (
    <div className='min-h-screen bg-background'>
      <Helmet>
        <title>
          About Me - Oluyinka Abubakar | Engineering Lead · MTN Nigeria
        </title>
        <meta
          name='description'
          content="Learn about Oluyinka Abubakar's engineering philosophy, core values, and 8+ years of experience building scalable systems and leading high-performing teams."
        />
        <meta
          property='og:title'
          content='About Oluyinka Abubakar - Engineering Lead'
        />
        <meta
          property='og:description'
          content='Engineering philosophy focused on building distributed systems that scale and teams that thrive. AWS Certified Solutions Architect Professional.'
        />
        <meta property='og:type' content='website' />
        <meta property='og:url' content='/about' />
        <link rel='canonical' href='/about' />
      </Helmet>
      <Navigation />
      <main className='pt-16'>
        <About />
      </main>
      <Footer />
    </div>
  );
}
