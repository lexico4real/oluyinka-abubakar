import { Button } from "@/components/ui/button";
import { Github, Linkedin, Twitter, Mail, Download } from "lucide-react";

export default function Hero() {
  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/oluyinka-abubakar-resume.pdf';

    link.setAttribute('download', 'Oluyinka_Abubakar_Resume.pdf');

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };;

  const startYear = 2009;
  const currentYear = new Date().getFullYear();
  const yearsOfExperience = currentYear - startYear;

  return (
    <section className='relative min-h-screen flex items-center justify-center pt-16 tech-grid'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
          <div className='animate-slide-up'>
            <p className='text-primary font-medium mb-2 text-lg'>
              Engineering Lead · MTN Nigeria
            </p>
            <h1 className='text-4xl md:text-6xl font-bold mb-6'>
              Oluyinka Abubakar
              <br />
              <span className='gradient-text'>Engineering Lead</span>
            </h1>
            <p className='text-xl text-muted-foreground mb-8 leading-relaxed'>
              {yearsOfExperience} years of engineering experience building
              scalable systems and leading high-performing teams. Passionate
              about innovative solutions, distributed architectures, and
              mentoring the next generation of engineers.
            </p>
            <div className='flex flex-col sm:flex-row gap-4'>
              <Button
                size='lg'
                onClick={() =>
                  document
                    .getElementById('contact')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                className='font-medium'
              >
                Let's Connect
              </Button>
              <Button
                variant='outline'
                size='lg'
                onClick={handleDownloadResume}
                className='font-medium'
              >
                <Download className='mr-2 h-4 w-4' />
                Download Resume
              </Button>
            </div>

            <div className='flex items-center space-x-6 mt-8'>
              <Button
                variant='ghost'
                size='icon'
                className='text-muted-foreground hover:text-primary'
              >
                <a
                  href='https://www.linkedin.com/in/oluyinka-abubakar/'
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label='LinkedIn'
                >
                  <Linkedin className='h-5 w-5' />
                </a>
              </Button>
              <Button
                variant='ghost'
                size='icon'
                className='text-muted-foreground hover:text-primary'
              >
                <a
                  href='https://github.com/lexico4real'
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label='GitHub'
                >
                  <Github className='h-5 w-5' />
                </a>
              </Button>
              <Button
                variant='ghost'
                size='icon'
                className='text-muted-foreground hover:text-primary'
              >
                <a
                  href='https://x.com/Bright1st'
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label='Twitter'
                >
                  <Twitter className='h-5 w-5' />
                </a>
              </Button>
              <Button
                variant='ghost'
                size='icon'
                className='text-muted-foreground hover:text-primary'
              >
                <a href='mailto:ahmedabubakar4real88@gmail.com' aria-label='Email'>
                  <Mail className='h-5 w-5' />
                </a>
              </Button>
            </div>
          </div>

          <div className='animate-bounce-in flex justify-center'>
            <img
              src='/profile.png'
              alt='Oluyinka Abubakar - Engineering Lead'
              className='w-full max-w-md rounded-2xl shadow-2xl object-cover'
            />
          </div>
        </div>
      </div>
    </section>
  );
}
