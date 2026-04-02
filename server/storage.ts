import { eq, desc, and } from "drizzle-orm";
import { db } from "./db";
import {
  contacts, blogPosts, comments, reactions,
  type Contact, type InsertContact,
  type BlogPost, type InsertBlogPost,
  type Comment, type InsertComment,
  type Reaction,
  type Experience, type Project, type Testimonial,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  createContact(contact: InsertContact): Promise<Contact>;
  getContacts(): Promise<Contact[]>;

  getExperiences(): Promise<Experience[]>;
  getProjects(): Promise<Project[]>;
  getTestimonials(): Promise<Testimonial[]>;

  getBlogPosts(): Promise<BlogPost[]>;
  getBlogPost(id: string): Promise<BlogPost | undefined>;
  createBlogPost(post: InsertBlogPost): Promise<BlogPost>;
  updateBlogPost(id: string, post: Partial<InsertBlogPost>): Promise<BlogPost | undefined>;
  deleteBlogPost(id: string): Promise<boolean>;

  getComments(postId: string): Promise<Comment[]>;
  createComment(comment: InsertComment): Promise<Comment>;

  getReactions(postId: string): Promise<Reaction[]>;
  addReaction(postId: string, emoji: string): Promise<Reaction>;
}

// Static portfolio data – no DB needed for these
const EXPERIENCES: Experience[] = [
  {
    id: "1",
    title: "Engineering Lead",
    company: "MTN Nigeria",
    period: "2018 - Present",
    description: "Leading engineering strategy and execution across MTN Nigeria's core technology platforms. Responsible for directing teams building systems that power Africa's largest telecommunications network serving 70M+ subscribers.",
    achievements: [
      "Led a team of 20+ engineers delivering mission-critical telecom infrastructure",
      "Architected microservices platform reducing system downtime by 60%",
      "Drove cloud migration strategy saving $2M+ annually in infrastructure costs",
      "Established engineering standards and mentorship programmes across business units",
    ],
    technologies: ["Java", "Kubernetes", "AWS", "Kafka", "PostgreSQL", "React"],
  },
  {
    id: "2",
    title: "Senior Software Engineer",
    company: "MTN Nigeria",
    period: "2013 - 2018",
    description: "Developed and scaled high-performance APIs and data processing pipelines supporting millions of daily active subscribers across MTN's digital services platform.",
    achievements: [
      "Built real-time billing system processing 500K+ transactions per hour",
      "Optimised database queries reducing API response time by 70%",
      "Designed fault-tolerant service mesh handling 99.99% uptime SLA",
      "Led code review culture improving deployment quality metrics by 45%",
    ],
    technologies: ["Python", "Django", "Redis", "Docker", "Oracle", "Node.js"],
  },
  {
    id: "3",
    title: "Software Engineer",
    company: "MTN Nigeria",
    period: "2008 - 2013",
    description: "Full-stack development building internal tools and customer-facing platforms for Nigeria's growing mobile subscriber base.",
    achievements: [
      "Developed customer self-service portal serving 5M+ users",
      "Built automated testing framework reducing production bugs by 60%",
      "Integrated payment gateway for airtime and data top-ups",
      "Set up CI/CD pipeline improving deployment frequency by 300%",
    ],
    technologies: ["Java", "Spring", "JavaScript", "MySQL", "Linux"],
  },
];

const PROJECTS: Project[] = [
  { id: "1", title: "E-commerce Analytics Platform", description: "Real-time analytics dashboard for e-commerce businesses with advanced reporting, customer insights, and performance metrics. Handles 10M+ events daily.", category: "web", technologies: ["React", "Node.js", "PostgreSQL", "AWS"], image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400", demoUrl: "#", githubUrl: "#", featured: true },
  { id: "2", title: "Distributed Payment System", description: "High-throughput payment processing system with fault tolerance, real-time fraud detection, and multi-currency support.", category: "api", technologies: ["Python", "FastAPI", "Redis", "Kubernetes"], image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400", githubUrl: "#", featured: true },
  { id: "3", title: "DevOps Automation Suite", description: "Complete CI/CD pipeline with automated testing, deployment, and monitoring. Reduced deployment time by 80%.", category: "infrastructure", technologies: ["Docker", "Terraform", "Jenkins", "Prometheus"], image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400", githubUrl: "#", featured: true },
  { id: "4", title: "Social Learning Platform", description: "Educational social network connecting learners worldwide with real-time messaging and collaborative learning tools.", category: "web", technologies: ["Vue.js", "Express", "Socket.io", "MongoDB"], image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400", demoUrl: "#", githubUrl: "#", featured: false },
  { id: "5", title: "React Performance Toolkit", description: "Open-source library for React performance optimization including hooks, components, and utilities.", category: "open-source", technologies: ["TypeScript", "React", "Webpack", "Jest"], image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400", githubUrl: "#", featured: false },
  { id: "6", title: "AI Model Serving API", description: "High-performance API for serving machine learning models with auto-scaling, model versioning, and A/B testing.", category: "api", technologies: ["Python", "TensorFlow", "FastAPI", "Docker"], image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400", githubUrl: "#", featured: false },
];

const TESTIMONIALS: Testimonial[] = [
  { id: "1", name: "Sarah Johnson", role: "CTO", company: "TechCorp Solutions", quote: "Alex is one of the most talented engineers I've worked with. His ability to architect complex systems while keeping the team motivated is exceptional.", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100", rating: 5 },
  { id: "2", name: "Emily Chen", role: "Senior Software Engineer", company: "TechCorp Solutions", quote: "Working under Alex's leadership transformed my career. His mentorship helped me grow from a junior to senior engineer in just two years.", image: "https://images.unsplash.com/photo-1494790108755-2616b332c1a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100", rating: 5 },
  { id: "3", name: "Michael Rodriguez", role: "Product Manager", company: "InnovateTech Inc.", quote: "Alex delivered our most critical project on time and under budget. The system he designed has been running flawlessly for over a year.", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100", rating: 5 },
];

// Seed blog posts (only inserted once when the table is empty)
const SEED_POSTS = [
  {
    title: "Building Resilient Microservices: A Complete Guide",
    excerpt: "Learn how to design and implement microservices that can handle failures gracefully, with practical examples and best practices from production systems.",
    content: `## Introduction\n\nBuilding resilient microservices is one of the most challenging aspects of modern software architecture. In this guide, we'll explore proven patterns and practical techniques that help your services remain stable under pressure.\n\n## Key Principles\n\n### Circuit Breaker Pattern\nThe circuit breaker pattern prevents cascading failures by stopping requests to failing services. When a service fails repeatedly, the circuit "opens" and requests fail immediately, giving the downstream service time to recover.\n\n### Retry with Exponential Backoff\nNot all failures are permanent. Transient network issues or temporary overloads can be handled by retrying with increasing delays between attempts.\n\n### Graceful Degradation\nDesign your services to provide reduced functionality rather than complete failure when dependencies are unavailable.\n\n## Conclusion\n\nBuilding resilient microservices requires intentional design from the start. By applying these patterns consistently, you can create systems that handle failures gracefully.`,
    tags: ["Microservices", "Architecture", "Best Practices"],
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300",
    published: true,
  },
  {
    title: "Leading High-Performance Engineering Teams",
    excerpt: "Strategies for building and leading engineering teams that deliver exceptional results while maintaining high morale and continuous growth.",
    content: `## The Foundation of Great Teams\n\nLeading engineering teams effectively requires balancing technical excellence with human connection. The best teams I've worked with share a few common traits: psychological safety, clear goals, and a culture of continuous improvement.\n\n## Creating Psychological Safety\n\nTeam members must feel safe to share ideas, ask questions, and admit mistakes without fear of judgment. As a leader, you set this tone by modeling vulnerability and rewarding honesty over perfection.\n\n## Setting Clear Goals\n\nEngineers perform best when they understand not just what to build, but why. Connect every project to business outcomes.\n\n## Conclusion\n\nGreat engineering leadership is less about technical expertise and more about creating the conditions for your team to do their best work.`,
    tags: ["Leadership", "Team Management", "Culture"],
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300",
    published: true,
  },
  {
    title: "React Performance: Beyond the Basics",
    excerpt: "Advanced techniques for optimizing React applications, including memory management, bundle splitting, and runtime performance monitoring.",
    content: `## Why Performance Matters\n\nUser experience is directly tied to performance. Studies show that every 100ms of latency costs conversion rates. For React applications, performance optimization is an ongoing practice, not a one-time fix.\n\n## Memoization Done Right\n\nReact.memo, useMemo, and useCallback are powerful tools, but overuse can actually hurt performance by adding unnecessary overhead.\n\n## Code Splitting\n\nBundle splitting with React.lazy and Suspense allows you to load components on demand, dramatically reducing initial load time.\n\n## Conclusion\n\nPerformance optimization is most effective when driven by measurement. Profile first, optimize the biggest bottlenecks, then measure again.`,
    tags: ["React", "Performance", "Optimization"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300",
    published: true,
  },
];

class DatabaseStorage implements IStorage {
  async createContact(insertContact: InsertContact): Promise<Contact> {
    const [contact] = await db.insert(contacts).values(insertContact).returning();
    return contact;
  }

  async getContacts(): Promise<Contact[]> {
    return db.select().from(contacts).orderBy(desc(contacts.createdAt));
  }

  async getExperiences(): Promise<Experience[]> { return EXPERIENCES; }
  async getProjects(): Promise<Project[]> { return PROJECTS; }
  async getTestimonials(): Promise<Testimonial[]> { return TESTIMONIALS; }

  async getBlogPosts(): Promise<BlogPost[]> {
    await this.seedIfEmpty();
    return db.select().from(blogPosts).orderBy(desc(blogPosts.createdAt));
  }

  async getBlogPost(id: string): Promise<BlogPost | undefined> {
    const [post] = await db.select().from(blogPosts).where(eq(blogPosts.id, id));
    return post;
  }

  async createBlogPost(post: InsertBlogPost): Promise<BlogPost> {
    const wordCount = post.content.trim().split(/\s+/).length;
    const minutes = Math.max(1, Math.round(wordCount / 200));
    const date = new Date().toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
    const [created] = await db.insert(blogPosts).values({
      ...post,
      date,
      readTime: `${minutes} min read`,
    }).returning();
    return created;
  }

  async updateBlogPost(id: string, updates: Partial<InsertBlogPost>): Promise<BlogPost | undefined> {
    const [updated] = await db.update(blogPosts).set(updates).where(eq(blogPosts.id, id)).returning();
    return updated;
  }

  async deleteBlogPost(id: string): Promise<boolean> {
    const result = await db.delete(blogPosts).where(eq(blogPosts.id, id)).returning();
    return result.length > 0;
  }

  async getComments(postId: string): Promise<Comment[]> {
    return db.select().from(comments).where(eq(comments.postId, postId)).orderBy(desc(comments.createdAt));
  }

  async createComment(insertComment: InsertComment): Promise<Comment> {
    const date = new Date().toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
    const [comment] = await db.insert(comments).values({ ...insertComment, date }).returning();
    return comment;
  }

  async getReactions(postId: string): Promise<Reaction[]> {
    return db.select().from(reactions).where(eq(reactions.postId, postId));
  }

  async addReaction(postId: string, emoji: string): Promise<Reaction> {
    const [existing] = await db.select().from(reactions)
      .where(and(eq(reactions.postId, postId), eq(reactions.emoji, emoji)));

    if (existing) {
      const [updated] = await db.update(reactions)
        .set({ count: existing.count + 1 })
        .where(eq(reactions.id, existing.id))
        .returning();
      return updated;
    }

    const [created] = await db.insert(reactions)
      .values({ id: randomUUID(), postId, emoji, count: 1 })
      .returning();
    return created;
  }

  private async seedIfEmpty(): Promise<void> {
    const existing = await db.select().from(blogPosts).limit(1);
    if (existing.length > 0) return;

    for (const post of SEED_POSTS) {
      const wordCount = post.content.trim().split(/\s+/).length;
      const minutes = Math.max(1, Math.round(wordCount / 200));
      await db.insert(blogPosts).values({
        ...post,
        date: new Date().toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }),
        readTime: `${minutes} min read`,
      });
    }
  }
}

export const storage = new DatabaseStorage();
