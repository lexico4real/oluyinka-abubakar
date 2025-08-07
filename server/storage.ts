import { type Contact, type InsertContact, type Experience, type Project, type BlogPost, type Testimonial } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Contact methods
  createContact(contact: InsertContact): Promise<Contact>;
  getContacts(): Promise<Contact[]>;
  
  // Portfolio content methods
  getExperiences(): Promise<Experience[]>;
  getProjects(): Promise<Project[]>;
  getBlogPosts(): Promise<BlogPost[]>;
  getTestimonials(): Promise<Testimonial[]>;
}

export class MemStorage implements IStorage {
  private contacts: Map<string, Contact>;
  private experiences: Experience[] = [];
  private projects: Project[] = [];
  private blogPosts: BlogPost[] = [];
  private testimonials: Testimonial[] = [];

  constructor() {
    this.contacts = new Map();
    this.initializePortfolioData();
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    const contact: Contact = {
      ...insertContact,
      id,
      createdAt: new Date(),
    };
    this.contacts.set(id, contact);
    return contact;
  }

  async getContacts(): Promise<Contact[]> {
    return Array.from(this.contacts.values());
  }

  async getExperiences(): Promise<Experience[]> {
    return this.experiences;
  }

  async getProjects(): Promise<Project[]> {
    return this.projects;
  }

  async getBlogPosts(): Promise<BlogPost[]> {
    return this.blogPosts;
  }

  async getTestimonials(): Promise<Testimonial[]> {
    return this.testimonials;
  }

  private initializePortfolioData() {
    this.experiences = [
      {
        id: "1",
        title: "Lead Software Engineer",
        company: "TechCorp Solutions",
        period: "2021 - Present",
        description: "Leading a team of 12 engineers in developing cloud-native microservices architecture. Responsible for technical strategy, system design, and team mentorship.",
        achievements: [
          "Reduced system latency by 40% through architectural improvements",
          "Led migration to Kubernetes, improving deployment efficiency by 60%",
          "Mentored 5 junior engineers, with 3 receiving promotions",
          "Implemented monitoring and alerting system reducing MTTR by 50%"
        ],
        technologies: ["Node.js", "Kubernetes", "AWS", "React", "PostgreSQL"]
      },
      {
        id: "2",
        title: "Senior Software Engineer",
        company: "InnovateTech Inc.",
        period: "2019 - 2021",
        description: "Developed high-performance APIs and data processing pipelines serving 2M+ daily active users. Collaborated with product teams to deliver scalable solutions.",
        achievements: [
          "Built real-time analytics system processing 100K events/second",
          "Optimized database queries reducing response time by 70%",
          "Designed API rate limiting system preventing service degradation",
          "Led code review process improving code quality metrics by 45%"
        ],
        technologies: ["Python", "Django", "Redis", "Docker", "MongoDB"]
      },
      {
        id: "3",
        title: "Software Engineer",
        company: "StartupFlow",
        period: "2017 - 2019",
        description: "Full-stack development in a fast-paced startup environment. Built MVP features and scaled the platform from prototype to production serving thousands of users.",
        achievements: [
          "Developed user authentication and authorization system",
          "Built responsive web application with React and Node.js",
          "Implemented automated testing reducing bug reports by 60%",
          "Set up CI/CD pipeline improving deployment frequency by 300%"
        ],
        technologies: ["JavaScript", "React", "Node.js", "MySQL", "Git"]
      }
    ];

    this.projects = [
      {
        id: "1",
        title: "E-commerce Analytics Platform",
        description: "Real-time analytics dashboard for e-commerce businesses with advanced reporting, customer insights, and performance metrics. Handles 10M+ events daily.",
        category: "web",
        technologies: ["React", "Node.js", "PostgreSQL", "AWS"],
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        demoUrl: "#",
        githubUrl: "#",
        featured: true
      },
      {
        id: "2",
        title: "Distributed Payment System",
        description: "High-throughput payment processing system with fault tolerance, real-time fraud detection, and multi-currency support. Processes 50K+ transactions/hour.",
        category: "api",
        technologies: ["Python", "FastAPI", "Redis", "Kubernetes"],
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        githubUrl: "#",
        featured: true
      },
      {
        id: "3",
        title: "DevOps Automation Suite",
        description: "Complete CI/CD pipeline with automated testing, deployment, and monitoring. Reduced deployment time by 80% and improved system reliability.",
        category: "infrastructure",
        technologies: ["Docker", "Terraform", "Jenkins", "Prometheus"],
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        githubUrl: "#",
        featured: true
      },
      {
        id: "4",
        title: "Social Learning Platform",
        description: "Educational social network connecting learners worldwide. Features real-time messaging, content sharing, and collaborative learning tools.",
        category: "web",
        technologies: ["Vue.js", "Express", "Socket.io", "MongoDB"],
        image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        demoUrl: "#",
        githubUrl: "#",
        featured: false
      },
      {
        id: "5",
        title: "React Performance Toolkit",
        description: "Open-source library for React performance optimization. Includes hooks, components, and utilities for monitoring and improving app performance.",
        category: "open-source",
        technologies: ["TypeScript", "React", "Webpack", "Jest"],
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        githubUrl: "#",
        featured: false
      },
      {
        id: "6",
        title: "AI Model Serving API",
        description: "High-performance API for serving machine learning models with auto-scaling, model versioning, and A/B testing capabilities.",
        category: "api",
        technologies: ["Python", "TensorFlow", "FastAPI", "Docker"],
        image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        githubUrl: "#",
        featured: false
      }
    ];

    this.blogPosts = [
      {
        id: "1",
        title: "Building Resilient Microservices: A Complete Guide",
        excerpt: "Learn how to design and implement microservices that can handle failures gracefully, with practical examples and best practices from production systems.",
        content: "",
        date: "Dec 15, 2023",
        readTime: "8 min read",
        tags: ["Microservices", "Architecture", "Best Practices"],
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300",
        published: true
      },
      {
        id: "2",
        title: "Leading High-Performance Engineering Teams",
        excerpt: "Strategies for building and leading engineering teams that deliver exceptional results while maintaining high morale and continuous growth.",
        content: "",
        date: "Dec 8, 2023",
        readTime: "6 min read",
        tags: ["Leadership", "Team Management", "Culture"],
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300",
        published: true
      },
      {
        id: "3",
        title: "React Performance: Beyond the Basics",
        excerpt: "Advanced techniques for optimizing React applications, including memory management, bundle splitting, and runtime performance monitoring.",
        content: "",
        date: "Nov 30, 2023",
        readTime: "10 min read",
        tags: ["React", "Performance", "Optimization"],
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300",
        published: true
      }
    ];

    this.testimonials = [
      {
        id: "1",
        name: "Sarah Johnson",
        role: "CTO",
        company: "TechCorp Solutions",
        quote: "Alex is one of the most talented engineers I've worked with. His ability to architect complex systems while keeping the team motivated and productive is exceptional.",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
        rating: 5
      },
      {
        id: "2",
        name: "Emily Chen",
        role: "Senior Software Engineer",
        company: "TechCorp Solutions",
        quote: "Working under Alex's leadership transformed my career. His mentorship and technical guidance helped me grow from a junior to senior engineer in just two years.",
        image: "https://images.unsplash.com/photo-1494790108755-2616b332c1a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
        rating: 5
      },
      {
        id: "3",
        name: "Michael Rodriguez",
        role: "Product Manager",
        company: "InnovateTech Inc.",
        quote: "Alex delivered our most critical project on time and under budget. The system he designed has been running flawlessly for over a year, handling our growth seamlessly.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
        rating: 5
      }
    ];
  }
}

export const storage = new MemStorage();
