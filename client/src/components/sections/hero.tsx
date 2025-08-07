import { Button } from "@/components/ui/button";
import { Github, Linkedin, Twitter, Mail, Download } from "lucide-react";

export default function Hero() {
  const handleDownloadResume = () => {
    // In a real implementation, this would trigger a resume download
    window.open("/resume.pdf", "_blank");
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 tech-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-up">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Lead Software Engineer &{" "}
              <span className="gradient-text">System Architect</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Building scalable systems and leading high-performing teams. Passionate about innovative solutions, 
              distributed architectures, and mentoring the next generation of engineers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="font-medium"
              >
                Let's Connect
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                onClick={handleDownloadResume}
                className="font-medium"
              >
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </Button>
            </div>
            
            <div className="flex items-center space-x-6 mt-8">
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                <Linkedin className="h-6 w-6" />
              </Button>
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                <Github className="h-6 w-6" />
              </Button>
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                <Twitter className="h-6 w-6" />
              </Button>
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                <Mail className="h-6 w-6" />
              </Button>
            </div>
          </div>
          
          <div className="animate-bounce-in">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600" 
              alt="Alex Chen - Professional headshot" 
              className="w-full max-w-md mx-auto rounded-2xl shadow-2xl" 
            />
          </div>
        </div>
      </div>
    </section>
  );
}
