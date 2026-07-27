import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  SiSpringboot,
  SiNodedotjs,
  SiPython,
  SiApachekafka,
  SiKubernetes,
  SiPostgresql,
  SiTypescript,
  SiRedis,
  SiDocker,
  SiReact,
  SiMysql,
  SiMongodb,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';

export default function Skills() {
  const programmingSkills = [
    { name: 'Java (Spring Boot / JSF)', level: 98, experience: 'Expert' }, // [cite: 1, 28, 85]
    { name: 'Node.js (NestJS / Express)', level: 95, experience: 'Expert' }, //
    { name: 'TypeScript / JavaScript', level: 92, experience: 'Expert' }, // [cite: 32, 83]
    { name: 'Python (FastAPI / Django)', level: 85, experience: 'Advanced' }, // [cite: 28, 97]
    { name: 'React / Next.js', level: 80, experience: 'Advanced' }, // [cite: 32, 101]
  ];

  const infrastructureSkills = [
    {
      name: 'Microservices & Distributed Systems',
      level: 96,
      experience: 'Expert',
    }, // [cite: 9, 29]
    {
      name: 'Event-Driven Architecture (Kafka/RabbitMQ)',
      level: 94,
      experience: 'Expert',
    }, // [cite: 30, 45, 56]
    {
      name: 'Cloud & DevOps (AWS / Azure / K8s)',
      level: 90,
      experience: 'Expert',
    }, // [cite: 46, 50]
    { name: 'Database Design (SQL & NoSQL)', level: 88, experience: 'Expert' }, // [cite: 44]
    {
      name: 'Observability (Prometheus / Grafana)',
      level: 85,
      experience: 'Advanced',
    }, // [cite: 50, 98]
  ];

  const techStack = [
    { name: 'Java', icon: FaJava, color: 'text-red-600' }, // [cite: 28]
    { name: 'Spring Boot', icon: SiSpringboot, color: 'text-green-600' }, // [cite: 28]
    { name: 'NestJS', icon: SiNodedotjs, color: 'text-red-500' }, // [cite: 28]
    { name: 'Kafka', icon: SiApachekafka, color: 'text-white' }, // [cite: 45, 56]
    { name: 'Redis', icon: SiRedis, color: 'text-red-500' }, // [cite: 44, 98]
    { name: 'Docker', icon: SiDocker, color: 'text-blue-500' }, // [cite: 46]
    { name: 'Kubernetes', icon: SiKubernetes, color: 'text-blue-500' }, // [cite: 46]
    { name: 'PostgreSQL', icon: SiPostgresql, color: 'text-blue-400' }, // [cite: 44, 98]
    { name: 'MySQL', icon: SiMysql, color: 'text-blue-400' }, // [cite: 44, 98]
    { name: 'MongoDB', icon: SiMongodb, color: 'text-green-500' }, // [cite: 44, 98]
    { name: 'TypeScript', icon: SiTypescript, color: 'text-blue-600' }, // [cite: 28]
    { name: 'Python', icon: SiPython, color: 'text-yellow-500' }, // [cite: 28]
    { name: 'React', icon: SiReact, color: 'text-blue-500' }, // [cite: 32, 101]
  ];

  return (
    <section id='skills' className='py-20 bg-card'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center mb-16'>
          <h2 className='text-3xl md:text-4xl font-bold mb-4'>
            Technical Expertise
          </h2>
          <p className='text-xl text-muted-foreground'>
            Specializing in high-availability distributed systems and
            mission-critical infrastructure. [cite: 9, 55]
          </p>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12'>
          <div>
            <h3 className='text-2xl font-bold mb-8 text-primary'>
              Backend & Frameworks
            </h3>
            <div className='space-y-6'>
              {programmingSkills.map((skill, index) => (
                <div key={index}>
                  <div className='flex justify-between mb-2'>
                    <span className='font-medium'>{skill.name}</span>
                    <span className='text-muted-foreground text-sm'>
                      {skill.experience}
                    </span>
                  </div>
                  <Progress value={skill.level} className='h-2 bg-primary/10' />
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className='text-2xl font-bold mb-8 text-primary'>
              Architecture & Infrastructure
            </h3>
            <div className='space-y-6'>
              {infrastructureSkills.map((skill, index) => (
                <div key={index}>
                  <div className='flex justify-between mb-2'>
                    <span className='font-medium'>{skill.name}</span>
                    <span className='text-muted-foreground text-sm'>
                      {skill.experience}
                    </span>
                  </div>
                  <Progress value={skill.level} className='h-2 bg-primary/10' />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className='mt-20'>
          <h3 className='text-2xl font-bold mb-10 text-center uppercase tracking-widest text-muted-foreground text-sm'>
            Core Technology Stack
          </h3>
          <div className='grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4'>
            {techStack.map((tech, index) => (
              <Card
                key={index}
                className='bg-muted/30 border-none hover:bg-primary/5 transition-colors duration-300'
              >
                <CardContent className='p-6 text-center'>
                  <tech.icon
                    className={`text-4xl ${tech.color} mb-3 mx-auto`}
                  />
                  <p className='text-xs font-bold uppercase tracking-tighter'>
                    {tech.name}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
