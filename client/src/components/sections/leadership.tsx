import { Card, CardContent } from '@/components/ui/card';
import { Users, Server, Zap, GraduationCap, CheckCircle2 } from 'lucide-react';

export default function Leadership() {
  const leadershipStats = [
    {
      icon: Users,
      title: 'Engineering Leadership',
      description:
        'Directing cross-functional teams to deliver secure, high-availability fintech and telecom platforms at scale[cite: 9, 10].',
      metrics: [
        { label: 'Team Size', value: '5-20 Engineers' },
        { label: 'Concurrent Users', value: '40,000+ ' },
        { label: 'Operational Efficiency', value: '+60% ' },
      ],
    },
    {
      icon: Server,
      title: 'Technical Architecture',
      description:
        'Specializing in distributed systems and event-driven architectures (Kafka/RabbitMQ) for mission-critical resilience[cite: 9, 56].',
      metrics: [
        { label: 'API Response', value: '< 1.5s (95%)' },
        { label: 'System Uptime', value: 'High Availability ' },
        { label: 'Infrastructure', value: 'Cloud-Native' },
      ],
    },
    {
      icon: GraduationCap,
      title: 'Mentorship & Growth',
      description:
        'Dedicated mentor who has guided a large cohort of developers into successful industry roles.',
      metrics: [
        { label: 'Students Mentored', value: '1,000+ ' },
        { label: 'Program Design', value: 'Hands-on' },
        { label: 'Community Impact', value: 'High' },
      ],
    },
  ];

  const philosophyAreas = [
    {
      title: 'Technical Excellence',
      points: [
        'Architect distributed systems for scalability and low latency',
        'Drive adoption of event-driven and asynchronous processing',
        'Enforce rigorous engineering standards and code quality',
        'Align platform execution with core business outcomes',
      ],
    },
    {
      title: 'Strategic Mentorship',
      points: [
        'Foster environments of ownership and accountability',
        'Design training focused on real-world application design',
        'Bridge the gap between product requirements and technical reality',
        'Elevate team capabilities through continuous knowledge sharing',
      ],
    },
  ];

  return (
    <section id='leadership' className='py-20 bg-muted/50'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center mb-16'>
          <h2 className='text-3xl md:text-4xl font-bold mb-4'>
            Leadership & Innovation
          </h2>
          <p className='text-xl text-muted-foreground max-w-2xl mx-auto'>
            Combining deep technical expertise with strategic leadership to
            scale systems and empower people[cite: 10].
          </p>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16'>
          {leadershipStats.map((stat, index) => (
            <Card key={index} className='card-hover flex flex-col'>
              <CardContent className='p-8 flex-1 flex flex-col text-center'>
                <div className='bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 transform rotate-3 hover:rotate-0 transition-transform'>
                  <stat.icon className='text-primary h-8 w-8' />
                </div>
                <h3 className='text-xl font-bold mb-4'>{stat.title}</h3>
                <p className='text-sm text-muted-foreground mb-6 flex-1 leading-relaxed'>
                  {stat.description}
                </p>
                <div className='space-y-3 pt-4 border-t border-muted/60'>
                  {stat.metrics.map((metric, metricIndex) => (
                    <div
                      key={metricIndex}
                      className='flex justify-between items-center text-xs uppercase tracking-wider'
                    >
                      <span className='text-muted-foreground font-semibold'>
                        {metric.label}
                      </span>
                      <span className='text-primary font-bold'>
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className='border-none bg-primary/5'>
          <CardContent className='p-8 md:p-12'>
            <h3 className='text-2xl font-bold mb-10 text-center flex items-center justify-center gap-3'>
              <Zap className='text-primary fill-primary/20' /> Leadership
              Philosophy
            </h3>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-12'>
              {philosophyAreas.map((area, index) => (
                <div key={index}>
                  <h4 className='font-bold text-lg mb-6 flex items-center gap-2'>
                    <div className='h-1 w-6 bg-primary rounded-full' />{' '}
                    {area.title}
                  </h4>
                  <ul className='space-y-4'>
                    {area.points.map((point, pointIndex) => (
                      <li
                        key={pointIndex}
                        className='flex items-start gap-3 text-muted-foreground leading-relaxed'
                      >
                        <CheckCircle2 className='h-5 w-5 text-primary shrink-0 mt-0.5' />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
