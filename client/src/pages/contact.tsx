import { Helmet } from 'react-helmet-async';
import Navigation from '@/components/layout/navigation';
import Footer from '@/components/layout/footer';
import Contact from '@/components/sections/contact';

export default function ContactPage() {
  return (
    <div className='min-h-screen bg-background'>
      <Helmet>
        <title>
          Contact - Oluyinka Abubakar | Engineering Lead · MTN Nigeria
        </title>
        <meta
          name='description'
          content='Get in touch with Oluyinka Abubakar for project collaboration, job opportunities, consulting inquiries, or speaking engagements. Based in San Francisco, CA.'
        />
        <meta
          property='og:title'
          content='Contact Oluyinka Abubakar - Engineering Lead'
        />
        <meta
          property='og:description'
          content='Ready to discuss your next project or explore opportunities? Connect with Oluyinka Abubakar for technical leadership and software engineering expertise.'
        />
        <meta property='og:type' content='website' />
        <meta property='og:url' content='/contact' />
        <link rel='canonical' href='/contact' />
      </Helmet>
      <Navigation />
      <main className='pt-16'>
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
