import { Card, CardContent } from "@/components/ui/card";
import { Users, Table, Lightbulb } from "lucide-react";

export default function Leadership() {
  const leadershipStats = [
    {
      icon: Users,
      title: "Team Management",
      description: "Led cross-functional teams of 5-15 engineers, fostering collaboration, mentorship, and continuous growth in agile environments.",
      metrics: [
        { label: "Team Performance", value: "95%" },
        { label: "Retention Rate", value: "92%" },
        { label: "Promotion Rate", value: "78%" },
      ]
    },
    {
      icon: Table,
      title: "System Architecture",
      description: "Designed scalable distributed systems serving millions of users with high availability, fault tolerance, and optimal performance.",
      metrics: [
        { label: "System Uptime", value: "99.9%" },
        { label: "Latency Reduction", value: "40%" },
        { label: "Cost Optimization", value: "35%" },
      ]
    },
    {
      icon: Lightbulb,
      title: "Innovation Driver",
      description: "Championed adoption of new technologies and methodologies, driving innovation while maintaining stability and reliability.",
      metrics: [
        { label: "New Tech Adoption", value: "8 projects" },
        { label: "Process Improvements", value: "12 initiatives" },
        { label: "Patent Applications", value: "3 pending" },
      ]
    }
  ];

  const philosophyAreas = [
    {
      title: "Technical Excellence",
      points: [
        "Advocate for clean, maintainable code and best practices",
        "Promote automated testing and continuous integration",
        "Champion performance optimization and scalability",
        "Foster a culture of technical learning and growth"
      ]
    },
    {
      title: "People Development",
      points: [
        "Provide mentorship and career guidance",
        "Create opportunities for skill development",
        "Encourage innovation and calculated risk-taking",
        "Build inclusive and collaborative environments"
      ]
    }
  ];

  return (
    <section id="leadership" className="py-20 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Leadership & Innovation</h2>
          <p className="text-xl text-muted-foreground">
            Building teams, architecting systems, and driving innovation
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {leadershipStats.map((stat, index) => (
            <Card key={index} className="card-hover text-center">
              <CardContent className="p-8">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <stat.icon className="text-primary h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-4">{stat.title}</h3>
                <p className="text-muted-foreground mb-6">{stat.description}</p>
                <div className="space-y-2 text-sm">
                  {stat.metrics.map((metric, metricIndex) => (
                    <div key={metricIndex} className="flex justify-between">
                      <span>{metric.label}</span>
                      <span className="text-accent font-medium">{metric.value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Leadership Philosophy */}
        <Card>
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold mb-6 text-center">Leadership Philosophy</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {philosophyAreas.map((area, index) => (
                <div key={index}>
                  <h4 className="font-semibold text-lg mb-4 text-primary">{area.title}</h4>
                  <ul className="space-y-2 text-muted-foreground">
                    {area.points.map((point, pointIndex) => (
                      <li key={pointIndex}>• {point}</li>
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
