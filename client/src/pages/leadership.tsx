import { Helmet } from 'react-helmet-async';
import Navigation from '@/components/layout/navigation';
import Footer from '@/components/layout/footer';
import Leadership from '@/components/sections/leadership';

export default function LeadershipPage() {
  return (
    <div className='min-h-screen bg-background'>
      <Helmet>
        <title>
          Leadership & Innovation - Oluyinka Abubakar | Engineering Lead · MTN
          Nigeria
        </title>
        <meta
          name='description'
          content="Learn about Oluyinka Abubakar's leadership philosophy, team management approach, and innovation initiatives. Leading high-performing engineering teams with 95% performance rate."
        />
        <meta
          property='og:title'
          content='Leadership & Innovation - Oluyinka Abubakar'
        />
        <meta
          property='og:description'
          content='Technical leadership focused on team development, system architecture, and driving innovation in engineering organizations.'
        />
        <meta property='og:type' content='website' />
        <meta property='og:url' content='/leadership' />
        <link rel='canonical' href='/leadership' />
      </Helmet>
      <Navigation />
      <main className='pt-16'>
        <Leadership />
      </main>
      <Footer />
    </div>
  );
}
