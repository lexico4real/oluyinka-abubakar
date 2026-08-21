import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Zap,
  Users,
  BarChart3,
  ShieldCheck,
  CheckCircle2,
  Code,
} from 'lucide-react';
import { SiApachekafka } from 'react-icons/si';

export default function About() {
  const achievements = [
    { icon: Zap, text: 'Reduced system processing time by 60%' },
    { icon: BarChart3, text: 'Improved user engagement by 35%' },
    {
      icon: ShieldCheck,
      text: 'Built & scaled platforms for high-traffic telecom environments',
    },
    {
      icon: Users,
      text: 'Engineering Lead at MTN Nigeria driving end-to-end delivery',
    },
  ];

  const techStack = [
    'Java (Spring Boot)',
    'Node.js (NestJS)',
    'React',
    'Docker',
    'Kubernetes',
    'Kafka',
    'Redis',
    'Python',
    'SQL-based systems',
    'NoSQL databases',
    'Cloud platforms (AWS/Azure)',
    'Observability tools (Prometheus/Grafana)',
    'OpenAI / GPT (LLMs)',
    'LangChain & LLM orchestration',
    'TensorFlow / PyTorch (ML)',
    'MLOps & Automation (Airflow / MLflow)',
    'OCR / Document Automation',
    'Terraform / Infrastructure as Code',
    'GitHub Actions (CI/CD)',
  ];

  const focusAreas = [
    'Scalable System Design',
    'Platform Engineering',
    'Software Engineering',
    'Distributed Systems',
    'AI/Data-Driven Solutions',
    'Clean Architecture',
    'AI Engineering',
    'Mentorship & Leadership',
  ];

  return (
    <section id='about' className='py-20 bg-card'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center mb-16'>
          <h2 className='text-3xl md:text-4xl font-bold mb-4'>About Me</h2>
          <p className='text-xl text-muted-foreground max-w-3xl mx-auto'>
            Building high-availability, large-scale systems where downtime is
            not an option.
          </p>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-start'>
          <div>
            <h3 className='text-2xl font-semibold mb-6 gradient-text'>
              Engineering Leadership
            </h3>
            <p className='text-lg text-muted-foreground mb-6 leading-relaxed'>
              At MTN Nigeria, I drive end-to-end delivery, from architecture to
              production; focusing on scalability, performance, and long-term
              maintainability. My work sits at the intersection of distributed
              systems, real-time processing, and mission-critical
              infrastructure.
            </p>
            <p className='text-lg text-muted-foreground mb-8 leading-relaxed'>
              Beyond systems, I build strong engineering teams, mentoring
              developers, enforcing clean architecture, and creating
              environments where ownership and accountability drive delivery.
            </p>

            <div className='space-y-4'>
              {achievements.map((achievement, index) => (
                <div key={index} className='flex items-center'>
                  <achievement.icon className='text-primary mr-3 h-5 w-5 shrink-0' />
                  <span className='text-foreground font-medium'>
                    {achievement.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className='space-y-6'>
            <Card>
              <CardContent className='p-6'>
                <h4 className='font-semibold text-lg mb-4 flex items-center gap-2'>
                  <Code className='h-5 w-5 text-primary' /> Core Stack
                </h4>
                <div className='flex flex-wrap gap-2'>
                  {techStack.map((tech, index) => (
                    <Badge
                      key={index}
                      variant='outline'
                      className='border-primary/20 text-foreground flex items-center gap-2'
                    >
                      {tech === 'Kafka' ? (
                        <>
                          <SiApachekafka className='h-4 w-4 text-current' />
                          <span>{tech}</span>
                        </>
                      ) : (
                        tech
                      )}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className='p-6'>
                <h4 className='font-semibold text-lg mb-4'>
                  Focus & Interests
                </h4>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
                  {focusAreas.map((area, index) => (
                    <div
                      key={index}
                      className='flex items-center gap-2 text-sm text-muted-foreground'
                    >
                      <CheckCircle2 className='h-4 w-4 text-primary/60' />
                      {area}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
