import { Button } from "@/components/ui/button";
import { Linkedin, Github, Twitter, Mail } from "lucide-react";

export default function Footer() {
  const quickLinks = [
    { href: "#about", label: "About" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#leadership", label: "Leadership" },
    { href: "#skills", label: "Skills" },
    { href: "#blog", label: "Blog" },
  ];

  const resources = [
    { href: "/resume", label: "Resume/CV" },
    { href: "/blog", label: "Technical Blog" },
    { href: "/speaking", label: "Speaking" },
    { href: "/open-source", label: "Open Source" },
    { href: "/contact", label: "Contact" },
  ];

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-gray-50 dark:bg-secondary text-gray-900 dark:text-secondary-foreground py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold gradient-text mb-4">Oluyinka Abubakar</h3>
            <p className="text-gray-600 dark:text-muted-foreground mb-4">
              Engineering Lead at MTN Nigeria with 17 years of experience building scalable systems and leading high-performing teams.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="text-gray-600 dark:text-muted-foreground hover:text-gray-900 dark:hover:text-foreground">
                <Linkedin className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-gray-600 dark:text-muted-foreground hover:text-gray-900 dark:hover:text-foreground">
                <Github className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-gray-600 dark:text-muted-foreground hover:text-gray-900 dark:hover:text-foreground">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-gray-600 dark:text-muted-foreground hover:text-gray-900 dark:hover:text-foreground">
                <Mail className="h-5 w-5" />
              </Button>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-gray-900 dark:text-foreground">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-gray-600 dark:text-muted-foreground hover:text-gray-900 dark:hover:text-foreground transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-gray-900 dark:text-foreground">Resources</h4>
            <ul className="space-y-2">
              {resources.map((resource) => (
                <li key={resource.href}>
                  {resource.href.startsWith("#") && resource.href !== "#contact" ? (
                    <a href={resource.href} className="text-gray-600 dark:text-muted-foreground hover:text-gray-900 dark:hover:text-foreground transition-colors duration-200">
                      {resource.label}
                    </a>
                  ) : resource.href === "#contact" ? (
                    <button
                      onClick={() => handleNavClick(resource.href)}
                      className="text-gray-600 dark:text-muted-foreground hover:text-gray-900 dark:hover:text-foreground transition-colors duration-200"
                    >
                      {resource.label}
                    </button>
                  ) : (
                    <a href={resource.href} className="text-gray-600 dark:text-muted-foreground hover:text-gray-900 dark:hover:text-foreground transition-colors duration-200">
                      {resource.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 dark:border-border mt-8 pt-8 text-center text-gray-600 dark:text-muted-foreground">
          <p>&copy; 2025 Oluyinka Abubakar. All rights reserved. Built with modern web technologies.</p>
        </div>
      </div>
    </footer>
  );
}
