import {
  type Contact, type InsertContact,
  type Experience, type Project,
  type BlogPost, type InsertBlogPost,
  type Comment, type InsertComment,
  type Reaction,
  type Testimonial,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  createContact(contact: InsertContact): Promise<Contact>;
  getContacts(): Promise<Contact[]>;

  getExperiences(): Promise<Experience[]>;
  getProjects(): Promise<Project[]>;

  getBlogPosts(): Promise<BlogPost[]>;
  getBlogPost(id: string): Promise<BlogPost | undefined>;
  createBlogPost(post: InsertBlogPost): Promise<BlogPost>;
  updateBlogPost(id: string, post: Partial<InsertBlogPost>): Promise<BlogPost | undefined>;
  deleteBlogPost(id: string): Promise<boolean>;

  getComments(postId: string): Promise<Comment[]>;
  createComment(comment: InsertComment): Promise<Comment>;

  getReactions(postId: string): Promise<Reaction[]>;
  addReaction(postId: string, emoji: string): Promise<Reaction>;

  getTestimonials(): Promise<Testimonial[]>;
}

export class MemStorage implements IStorage {
  private contacts: Map<string, Contact> = new Map();
  private experiences: Experience[] = [];
  private projects: Project[] = [];
  private blogPosts: BlogPost[] = [];
  private comments: Comment[] = [];
  private reactions: Reaction[] = [];
  private testimonials: Testimonial[] = [];

  constructor() {
    this.initializePortfolioData();
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    const contact: Contact = { ...insertContact, id, createdAt: new Date() };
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

  async getBlogPost(id: string): Promise<BlogPost | undefined> {
    return this.blogPosts.find(p => p.id === id);
  }

  async createBlogPost(post: InsertBlogPost): Promise<BlogPost> {
    const id = randomUUID();
    const wordCount = post.content.trim().split(/\s+/).length;
    const minutes = Math.max(1, Math.round(wordCount / 200));
    const now = new Date();
    const date = now.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
    const newPost: BlogPost = {
      ...post,
      id,
      date,
      readTime: `${minutes} min read`,
    };
    this.blogPosts.unshift(newPost);
    return newPost;
  }

  async updateBlogPost(id: string, updates: Partial<InsertBlogPost>): Promise<BlogPost | undefined> {
    const idx = this.blogPosts.findIndex(p => p.id === id);
    if (idx === -1) return undefined;
    this.blogPosts[idx] = { ...this.blogPosts[idx], ...updates };
    return this.blogPosts[idx];
  }

  async deleteBlogPost(id: string): Promise<boolean> {
    const idx = this.blogPosts.findIndex(p => p.id === id);
    if (idx === -1) return false;
    this.blogPosts.splice(idx, 1);
    return true;
  }

  async getComments(postId: string): Promise<Comment[]> {
    return this.comments.filter(c => c.postId === postId);
  }

  async createComment(insertComment: InsertComment): Promise<Comment> {
    const id = randomUUID();
    const now = new Date();
    const date = now.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
    const comment: Comment = { ...insertComment, id, date };
    this.comments.push(comment);
    return comment;
  }

  async getReactions(postId: string): Promise<Reaction[]> {
    return this.reactions.filter(r => r.postId === postId);
  }

  async addReaction(postId: string, emoji: string): Promise<Reaction> {
    const existing = this.reactions.find(r => r.postId === postId && r.emoji === emoji);
    if (existing) {
      existing.count += 1;
      return existing;
    }
    const reaction: Reaction = { id: randomUUID(), postId, emoji, count: 1 };
    this.reactions.push(reaction);
    return reaction;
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
        description: "Developed high-performance APIs and data processing pipelines serving 2M+ daily active users.",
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
        description: "Full-stack development in a fast-paced startup environment.",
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
        description: "High-throughput payment processing system with fault tolerance, real-time fraud detection, and multi-currency support.",
        category: "api",
        technologies: ["Python", "FastAPI", "Redis", "Kubernetes"],
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        githubUrl: "#",
        featured: true
      },
      {
        id: "3",
        title: "DevOps Automation Suite",
        description: "Complete CI/CD pipeline with automated testing, deployment, and monitoring. Reduced deployment time by 80%.",
        category: "infrastructure",
        technologies: ["Docker", "Terraform", "Jenkins", "Prometheus"],
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        githubUrl: "#",
        featured: true
      },
      {
        id: "4",
        title: "Social Learning Platform",
        description: "Educational social network connecting learners worldwide with real-time messaging and collaborative learning tools.",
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
        description: "Open-source library for React performance optimization including hooks, components, and utilities.",
        category: "open-source",
        technologies: ["TypeScript", "React", "Webpack", "Jest"],
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        githubUrl: "#",
        featured: false
      },
      {
        id: "6",
        title: "AI Model Serving API",
        description: "High-performance API for serving machine learning models with auto-scaling, model versioning, and A/B testing.",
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
        content: `## Introduction\n\nBuilding resilient microservices is one of the most challenging aspects of modern software architecture. In this guide, we'll explore proven patterns and practical techniques that help your services remain stable under pressure.\n\n## Key Principles\n\n### Circuit Breaker Pattern\nThe circuit breaker pattern prevents cascading failures by stopping requests to failing services. When a service fails repeatedly, the circuit "opens" and requests fail immediately, giving the downstream service time to recover.\n\n### Retry with Exponential Backoff\nNot all failures are permanent. Transient network issues or temporary overloads can be handled by retrying with increasing delays between attempts.\n\n### Graceful Degradation\nDesign your services to provide reduced functionality rather than complete failure when dependencies are unavailable. A product page that can't load reviews is better than one that returns a 500 error.\n\n## Conclusion\n\nBuilding resilient microservices requires intentional design from the start. By applying these patterns consistently, you can create systems that handle failures gracefully and maintain a great user experience even under adverse conditions.`,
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
        content: `## The Foundation of Great Teams\n\nLeading engineering teams effectively requires balancing technical excellence with human connection. The best teams I've worked with share a few common traits: psychological safety, clear goals, and a culture of continuous improvement.\n\n## Creating Psychological Safety\n\nTeam members must feel safe to share ideas, ask questions, and admit mistakes without fear of judgment. As a leader, you set this tone by modeling vulnerability and rewarding honesty over perfection.\n\n## Setting Clear Goals\n\nEngineers perform best when they understand not just what to build, but why. Connect every project to business outcomes and make sure the team can see how their work contributes to the bigger picture.\n\n## Continuous Growth\n\nThe best engineers are lifelong learners. Create space for experimentation, sponsor conference attendance, and build in time for technical exploration alongside delivery work.\n\n## Conclusion\n\nGreat engineering leadership is less about technical expertise and more about creating the conditions for your team to do their best work.`,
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
        content: `## Why Performance Matters\n\nUser experience is directly tied to performance. Studies show that every 100ms of latency costs conversion rates. For React applications, performance optimization is an ongoing practice, not a one-time fix.\n\n## Memoization Done Right\n\nReact.memo, useMemo, and useCallback are powerful tools, but overuse can actually hurt performance by adding unnecessary overhead. Only memoize values that are expensive to compute or objects/functions passed to deeply nested children.\n\n## Code Splitting\n\nBundle splitting with React.lazy and Suspense allows you to load components on demand, dramatically reducing initial load time. Split at the route level first, then at the component level for heavy features.\n\n## Virtual Scrolling\n\nFor long lists, rendering only visible items with a virtual scroll library like react-virtual can reduce DOM nodes from thousands to tens, massively improving scroll performance.\n\n## Profiling in Production\n\nUse the React Profiler and browser performance tools to identify real bottlenecks. Profile in production mode — development mode adds significant overhead that can mislead your analysis.\n\n## Conclusion\n\nPerformance optimization is most effective when driven by measurement. Profile first, optimize the biggest bottlenecks, then measure again.`,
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
        quote: "Alex delivered our most critical project on time and under budget. The system he designed has been running flawlessly for over a year.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
        rating: 5
      }
    ];
  }
}

export const storage = new MemStorage();
