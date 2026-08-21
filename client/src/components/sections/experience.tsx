import { useQuery } from '@tanstack/react-query';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

// The experience data structured based on your CV
const experienceData = [
  {
    id: 1,
    title: 'Engineering Lead',
    company: 'MTN Nigeria',
    location: 'Lagos, Nigeria',
    period: 'JUL 2022 - PRESENT',
    description:
      'Leading the design and delivery of mission-critical telecom and fintech platforms used by thousands of agents and customers.',
    achievements: [
      'Architected and scaled systems supporting 70,000+ concurrent users with high availability and low latency.',
      'Improved operational efficiency by 60% through delivery of platform features like role audit systems.',
      'Implemented event-driven architectures (Kafka/RabbitMQ) to decouple services and improve system resilience.',
      'Introduced AI-driven capabilities via Amazon Rekognition to improve automation efficiency.',
      'Led development of LLM-based automation (OpenAI / GPT + LangChain) for customer support and internal workflows, reducing manual triage and accelerating resolution times.',
      'Built ML pipelines and MLOps workflows (TensorFlow / PyTorch, Airflow) for anomaly detection and operational automation.',
      'Mentored engineers and drove improvements in code quality and engineering practices.',
    ],
    technologies: [
      'Java (Spring Boot)',
      'Node.js (NestJS)',
      'Kafka',
      'RabbitMQ',
      'Kubernetes',
      'Amazon Rekognition',
      'OpenAI (GPT)',
      'LangChain',
      'TensorFlow / PyTorch',
      'Airflow',
      'Redis',
    ],
  },
  {
    id: 2,
    title: 'Senior Software Engineer',
    company: 'Fidelity Bank PLC',
    location: 'Lagos, Nigeria',
    period: 'MAY 2021 - JUL 2022',
    description:
      'Built and scaled fintech applications focused on onboarding, engagement, and retention.',
    achievements: [
      'Increased platform engagement by developing robust backend systems in Java, Node.js, and Python.',
      'Improved customer retention through performance optimization and enhanced user experience.',
      'Delivered multiple high-impact product features using data-driven insights.',
      'Implemented automation and ML-powered document processing for KYC/onboarding workflows, reducing manual review effort and improving throughput.',
    ],
    technologies: [
      'Java',
      'Node.js',
      'Python',
      'Data-Driven Insights',
      'Performance Optimization',
      'Machine Learning',
      'OCR / Document Automation',
      'Data Pipelines',
    ],
  },
  {
    id: 3,
    title: 'Software Development Mentor',
    company: 'Aptech Computer Education',
    location: 'Lagos, Nigeria',
    period: 'JAN 2019 - APR 2021',
    description:
      'Mentored a large cohort of developers transitioning into industry roles.',
    achievements: [
      'Designed hands-on training programs focused on real-world application development and system design.',
      'Successfully guided 1,500+ students through technical curricula.',
      'Delivered modules on machine learning fundamentals, AI ethics, and internet of things (IoT).',
    ],
    technologies: [
      'System Design',
      'Mentorship',
      'Training Programs',
      'Software Engineering Principles',
      'Python',
      'TensorFlow / PyTorch',
    ],
  },
];

export default function Experience() {
  // Assuming the query fetches the structured data above
  const { data: experiences, isLoading } = useQuery({
    queryKey: ['/api/experiences'],
    initialData: experienceData, // Temporarily using local data for immediate update
  });

  if (isLoading) {
    return (
      <section id='experience' className='py-20 bg-muted/50'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-16'>
            <Skeleton className='h-10 w-64 mx-auto mb-4' />
            <Skeleton className='h-6 w-96 mx-auto' />
          </div>
          <div className='space-y-8'>
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className='h-64 w-full rounded-xl' />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id='experience' className='py-20 bg-muted/30'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center mb-16'>
          <h2 className='text-3xl md:text-4xl font-bold mb-4'>
            Professional Experience (Last 3)
          </h2>
          <p className='text-xl text-muted-foreground max-w-2xl mx-auto'>
            A track record of driving technical strategy and scaling
            mission-critical platforms.
          </p>
        </div>

        <div className='space-y-8 relative'>
          {experiences?.map((experience) => (
            <Card
              key={experience.id}
              className='border-none shadow-sm bg-card hover:shadow-md transition-shadow duration-300'
            >
              <CardContent className='p-8'>
                <div className='flex flex-col lg:flex-row lg:justify-between mb-6'>
                  <div className='space-y-2'>
                    <div className='flex items-center gap-2 text-primary'>
                      <Briefcase className='h-5 w-5' />
                      <h3 className='text-2xl font-bold'>{experience.title}</h3>
                    </div>
                    <p className='text-xl font-semibold text-foreground/80'>
                      {experience.company}
                    </p>
                    <div className='flex flex-wrap gap-4 text-sm text-muted-foreground pt-1'>
                      <span className='flex items-center gap-1'>
                        <Calendar className='h-4 w-4' /> {experience.period}
                      </span>
                      <span className='flex items-center gap-1'>
                        <MapPin className='h-4 w-4' /> {experience.location}
                      </span>
                    </div>
                  </div>
                </div>

                <p className='text-lg leading-relaxed text-muted-foreground mb-6'>
                  {experience.description}
                </p>

                <div className='grid md:grid-cols-1 gap-6 mb-8'>
                  <div>
                    <h4 className='font-bold text-foreground mb-3 uppercase tracking-wider text-xs'>
                      Core Impact & Achievements
                    </h4>
                    <ul className='space-y-3'>
                      {experience.achievements.map((achievement, idx) => (
                        <li
                          key={idx}
                          className='flex items-start gap-3 text-muted-foreground'
                        >
                          <div className='mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0' />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className='pt-4 border-t border-muted'>
                  <div className='flex flex-wrap gap-2'>
                    {experience.technologies.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant='secondary'
                        className='px-3 py-1 bg-primary/5 text-primary border-primary/10 hover:bg-primary/10 transition-colors'
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
