import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Users, Rocket, Award } from "lucide-react";

export default function About() {
  const achievements = [
    { icon: Code, text: "17 years of software engineering experience" },
    { icon: Users, text: "Led teams of 5-20 engineers across multiple projects" },
    { icon: Rocket, text: "Delivered 30+ production systems serving millions of users" },
    { icon: Award, text: "Engineering Lead at MTN Nigeria" },
  ];

  const coreValues = [
    "Simplicity over complexity",
    "Team growth and mentorship",
    "Continuous learning and innovation",
    "User-centric system design",
  ];

  const interests = [
    "Distributed Systems",
    "Team Leadership",
    "Telecommunications",
    "Open Source",
    "Mentoring",
    "Architecture",
  ];

  return (
    <section id="about" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Passionate about building systems that scale and teams that thrive
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-semibold mb-6 gradient-text">Engineering Philosophy</h3>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              With over 17 years of experience in software engineering, I specialize in building distributed systems
              that handle millions of users while maintaining simplicity and reliability. As Engineering Lead at MTN Nigeria,
              I drive technical strategy across one of Africa's largest telecommunications networks.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              I believe in empowering teams through clear communication, knowledge sharing, and creating environments
              where innovation flourishes. My technical focus spans cloud architecture, microservices, and performance optimization
              at scale.
            </p>

            <div className="space-y-4">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-center">
                  <achievement.icon className="text-primary mr-3 h-5 w-5 shrink-0" />
                  <span>{achievement.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h4 className="font-semibold text-lg mb-3">Core Values</h4>
                <ul className="space-y-2 text-muted-foreground">
                  {coreValues.map((value, index) => (
                    <li key={index}>• {value}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h4 className="font-semibold text-lg mb-3">Interests</h4>
                <div className="flex flex-wrap gap-2">
                  {interests.map((interest, index) => (
                    <Badge key={index} variant="secondary" className="bg-primary/10 text-primary">
                      {interest}
                    </Badge>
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
