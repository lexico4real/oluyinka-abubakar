import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { 
  SiReact, 
  SiNodedotjs, 
  SiPython, 
  SiAmazon, 
  SiDocker, 
  SiPostgresql 
} from "react-icons/si";

export default function Skills() {
  const programmingSkills = [
    { name: "JavaScript / TypeScript", level: 95, experience: "Expert" },
    { name: "Python", level: 90, experience: "Expert" },
    { name: "React / Next.js", level: 93, experience: "Expert" },
    { name: "Node.js / Express", level: 88, experience: "Expert" },
    { name: "Go / Rust", level: 75, experience: "Advanced" },
  ];

  const cloudSkills = [
    { name: "AWS / Azure", level: 92, experience: "Expert" },
    { name: "Docker / Kubernetes", level: 89, experience: "Expert" },
    { name: "Terraform / IaC", level: 85, experience: "Advanced" },
    { name: "CI/CD Pipelines", level: 87, experience: "Expert" },
    { name: "Monitoring & Observability", level: 82, experience: "Advanced" },
  ];

  const techStack = [
    { name: "React", icon: SiReact, color: "text-blue-500" },
    { name: "Node.js", icon: SiNodedotjs, color: "text-green-500" },
    { name: "Python", icon: SiPython, color: "text-blue-600" },
    { name: "AWS", icon: SiAmazon, color: "text-orange-500" },
    { name: "Docker", icon: SiDocker, color: "text-blue-400" },
    { name: "PostgreSQL", icon: SiPostgresql, color: "text-purple-500" },
  ];

  return (
    <section id="skills" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Skills</h2>
          <p className="text-xl text-muted-foreground">
            A comprehensive toolkit for modern software development
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-8">Programming & Frameworks</h3>
            <div className="space-y-6">
              {programmingSkills.map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-muted-foreground">{skill.experience}</span>
                  </div>
                  <Progress value={skill.level} className="h-2" />
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold mb-8">Cloud & Infrastructure</h3>
            <div className="space-y-6">
              {cloudSkills.map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-muted-foreground">{skill.experience}</span>
                  </div>
                  <Progress value={skill.level} className="h-2" />
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Technology Stack */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold mb-8 text-center">Technology Stack</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {techStack.map((tech, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-200">
                <CardContent className="p-4 text-center">
                  <tech.icon className={`text-3xl ${tech.color} mb-2 mx-auto`} />
                  <p className="font-medium">{tech.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
