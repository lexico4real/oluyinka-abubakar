import { eq, desc, and } from 'drizzle-orm';
import { db } from './db';
import {
  contacts,
  blogPosts,
  comments,
  reactions,
  type Contact,
  type InsertContact,
  type BlogPost,
  type InsertBlogPost,
  type Comment,
  type InsertComment,
  type Reaction,
  type Experience,
  type Project,
  type Testimonial,
} from '@shared/schema';
import { randomUUID } from 'crypto';

export interface IStorage {
  createContact(contact: InsertContact): Promise<Contact>;
  getContacts(): Promise<Contact[]>;

  getExperiences(): Promise<Experience[]>;
  getProjects(): Promise<Project[]>;
  getTestimonials(): Promise<Testimonial[]>;

  getBlogPosts(): Promise<BlogPost[]>;
  getBlogPost(id: string): Promise<BlogPost | undefined>;
  createBlogPost(post: InsertBlogPost): Promise<BlogPost>;
  updateBlogPost(
    id: string,
    post: Partial<InsertBlogPost>,
  ): Promise<BlogPost | undefined>;
  deleteBlogPost(id: string): Promise<boolean>;

  getComments(postId: string): Promise<Comment[]>;
  createComment(comment: InsertComment): Promise<Comment>;

  getReactions(postId: string): Promise<Reaction[]>;
  addReaction(postId: string, emoji: string): Promise<Reaction>;
}

// Static portfolio data – no DB needed for these
const EXPERIENCES: Experience[] = [
  {
    id: '1',
    title: 'Engineering Lead',
    company: 'MTN Nigeria',
    period: '2018 - Present',
    description:
      "Leading engineering strategy and execution across MTN Nigeria's core technology platforms. Responsible for directing teams building systems that power Africa's largest telecommunications network serving 70M+ subscribers.",
    achievements: [
      'Led a team of 20+ engineers delivering mission-critical telecom infrastructure',
      'Architected microservices platform reducing system downtime by 60%',
      'Drove cloud migration strategy saving $2M+ annually in infrastructure costs',
      'Established engineering standards and mentorship programmes across business units',
    ],
    technologies: ['Java', 'Kubernetes', 'AWS', 'Kafka', 'PostgreSQL', 'React'],
  },
  {
    id: '2',
    title: 'Senior Software Engineer',
    company: 'MTN Nigeria',
    period: '2013 - 2018',
    description:
      "Developed and scaled high-performance APIs and data processing pipelines supporting millions of daily active subscribers across MTN's digital services platform.",
    achievements: [
      'Built real-time billing system processing 500K+ transactions per hour',
      'Optimised database queries reducing API response time by 70%',
      'Designed fault-tolerant service mesh handling 99.99% uptime SLA',
      'Led code review culture improving deployment quality metrics by 45%',
    ],
    technologies: ['Python', 'Django', 'Redis', 'Docker', 'Oracle', 'Node.js'],
  },
  {
    id: '3',
    title: 'Software Engineer',
    company: 'MTN Nigeria',
    period: '2008 - 2013',
    description:
      "Full-stack development building internal tools and customer-facing platforms for Nigeria's growing mobile subscriber base.",
    achievements: [
      'Developed customer self-service portal serving 5M+ users',
      'Built automated testing framework reducing production bugs by 60%',
      'Integrated payment gateway for airtime and data top-ups',
      'Set up CI/CD pipeline improving deployment frequency by 300%',
    ],
    technologies: ['Java', 'Spring', 'JavaScript', 'MySQL', 'Linux'],
  },
];

const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'E-commerce Analytics Platform',
    description:
      'Real-time analytics dashboard for e-commerce businesses with advanced reporting, customer insights, and performance metrics. Handles 10M+ events daily.',
    category: 'web',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
    demoUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    id: '2',
    title: 'Fintech Payment Gateway',
    description:
      'High-throughput payment processing architecture featuring real-time fraud detection and event-driven settlement using Kafka.',
    category: 'api',
    technologies: ['Java', 'Kafka', 'Spring Boot', 'Kubernetes'],
    image:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
    featured: true,
  },
  {
    id: '3',
    title: 'Fleet Management Ecosystem',
    description:
      'End-to-end logistics platform overseeing real-time vehicle tracking, fuel monitoring, and maintenance scheduling for large-scale enterprise fleets.',
    category: 'infrastructure',
    technologies: ['NestJS', 'PostgreSQL', 'Redis', 'Docker'],
    image:
      'https://www.teslarati.com/wp-content/uploads/2024/07/standard-fleet-up-fit-1536x977.jpg',
    featured: true,
  },
  {
    id: '4',
    title: 'Social Learning Platform',
    description:
      'Educational social network connecting learners worldwide with real-time messaging and collaborative learning tools.',
    category: 'web',
    technologies: ['Vue.js', 'Express', 'Socket.io', 'MongoDB'],
    image:
      'https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
    demoUrl: '#',
    githubUrl: '#',
    featured: false,
  },
  {
    id: '5',
    title: 'GitSwitch CLI & VS Code Extension',
    description:
      'Lead maintainer of an open-source tool suite that allows developers to seamlessly switch between multiple Git profiles, optimizing local workflow for contributors.',
    category: 'open-source',
    technologies: ['TypeScript', 'Node.js', 'VS Code API', 'CLI'],
    image:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
    githubUrl: 'https://github.com/your-username/gitswitch', // Update with actual URL
    featured: true,
  },
  {
    id: '6',
    title: 'Enterprise Single Service Portal',
    description:
      'A massive-scale service management system for a major telecommunications provider. Integrated liveness detection and automated inventory management for millions of subscribers.',
    category: 'web',
    technologies: [
      'React',
      'NestJS',
      'PostgreSQL',
      'Azure',
      'Kubernetes',
      'Redis',
      'Microservices',
    ],
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
    githubUrl: '#',
    featured: true,
  },
  {
    id: '7',
    title: 'Competency Assessment Portal',
    description:
      'A professional assessment tool designed to evaluate and track engineering talent across various technical domains and leadership levels.',
    category: 'web',
    technologies: ['Java', 'Spring Boot', 'Oracle', 'Microservices'],
    image:
      'https://ap.infinikorn.com/assets/login-image-a20b5005d1f645b0c7e7a79f69295cdaef89f17991a4be00a19e6329480a5515.png',
    featured: false,
  },
  {
    id: '8',
    title: 'Data-Driven Football Predictor',
    description:
      'A sophisticated analytics engine and risk assessment tool for football fixtures, leveraging historical data for predictive insights.',
    category: 'api',
    technologies: ['Python', 'Pandas', 'Excel/VBA', 'Next.js'],
    image:
      'https://play-lh.googleusercontent.com/BERSjBgc-q_A1Z9kJ2sqyzLrcbhGpVdb11IeR5hcpZ05ArA7-7Vf5NkOEyk-uuk9Ifb-DHY7KqhjIpRHXNHo61g=w480-h960-rw',
    featured: false,
  },
];

const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Kehinde Yahaya',
    role: 'Software Developer (CTO)',
    company: 'OSCE Guide',
    quote:
      "Yinka is one of the most talented engineers I've worked with. His ability to architect complex systems while keeping the team motivated is exceptional.",
    image:
      'https://media.licdn.com/dms/image/v2/C4E03AQFlP4bLdJFwHA/profile-displayphoto-shrink_100_100/profile-displayphoto-shrink_100_100/0/1648113656955?e=1776902400&v=beta&t=QKEYdIdFgASf_0cLW-dSWnmIn7gNh8nB323jUoixYZM',
    rating: 5,
  },
  {
    id: '2',
    name: 'Taiwo Oyewole',
    role: 'IT System Specialist',
    company: 'Eastern Illiois University',
    quote:
      "Working under Oluyinka's leadership transformed my career. His mentorship helped me grow from a junior to senior engineer in just two years.",
    image:
      'https://media.licdn.com/dms/image/v2/D4D03AQG3iujnNCLvuA/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1676046521422?e=1776902400&v=beta&t=ipY76IkpA_e6tL4mbTxJFCAT_qyQ7gkTfJJGEIkDN0g',
    rating: 5,
  },
  {
    id: '3',
    name: 'Promise Okosun',
    role: 'Data Quality & Governance Manager',
    company: 'Nigeria Breweries Plc',
    quote:
      'I worked with Oluyinka for a year and 6 months. I find him friendly, smart working and discipline in carrying out his duties...',
    image:
      'https://media.licdn.com/dms/image/v2/D4E03AQHtXrd7PVxNlw/profile-displayphoto-scale_200_200/B4EZy9SPQ2GYAc-/0/1772702204524?e=1776902400&v=beta&t=vPZ8fb263rm6ucx1Bmei50JYCkUgsWRJa_kvJ2T3NkM',
    rating: 5,
  },
];

// Seed blog posts (only inserted once when the table is empty)
const SEED_POSTS = [
  {
    title: 'Building Resilient Microservices: A Complete Guide',
    excerpt:
      'Learn how to design and implement microservices that can handle failures gracefully, with practical examples and best practices from production systems.',
    content: `## Introduction\n\nBuilding resilient microservices is one of the most challenging aspects of modern software architecture. In this guide, we'll explore proven patterns and practical techniques that help your services remain stable under pressure.\n\n## Key Principles\n\n### Circuit Breaker Pattern\nThe circuit breaker pattern prevents cascading failures by stopping requests to failing services. When a service fails repeatedly, the circuit "opens" and requests fail immediately, giving the downstream service time to recover.\n\n### Retry with Exponential Backoff\nNot all failures are permanent. Transient network issues or temporary overloads can be handled by retrying with increasing delays between attempts.\n\n### Graceful Degradation\nDesign your services to provide reduced functionality rather than complete failure when dependencies are unavailable.\n\n## Conclusion\n\nBuilding resilient microservices requires intentional design from the start. By applying these patterns consistently, you can create systems that handle failures gracefully.`,
    tags: ['Microservices', 'Architecture', 'Best Practices'],
    image:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300',
    published: true,
  },
  {
    title: 'Leading High-Performance Engineering Teams',
    excerpt:
      'Strategies for building and leading engineering teams that deliver exceptional results while maintaining high morale and continuous growth.',
    content: `## The Foundation of Great Teams\n\nLeading engineering teams effectively requires balancing technical excellence with human connection. The best teams I've worked with share a few common traits: psychological safety, clear goals, and a culture of continuous improvement.\n\n## Creating Psychological Safety\n\nTeam members must feel safe to share ideas, ask questions, and admit mistakes without fear of judgment. As a leader, you set this tone by modeling vulnerability and rewarding honesty over perfection.\n\n## Setting Clear Goals\n\nEngineers perform best when they understand not just what to build, but why. Connect every project to business outcomes.\n\n## Conclusion\n\nGreat engineering leadership is less about technical expertise and more about creating the conditions for your team to do their best work.`,
    tags: ['Leadership', 'Team Management', 'Culture'],
    image:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300',
    published: true,
  },
  {
    title: 'React Performance: Beyond the Basics',
    excerpt:
      'Advanced techniques for optimizing React applications, including memory management, bundle splitting, and runtime performance monitoring.',
    content: `## Why Performance Matters\n\nUser experience is directly tied to performance. Studies show that every 100ms of latency costs conversion rates. For React applications, performance optimization is an ongoing practice, not a one-time fix.\n\n## Memoization Done Right\n\nReact.memo, useMemo, and useCallback are powerful tools, but overuse can actually hurt performance by adding unnecessary overhead.\n\n## Code Splitting\n\nBundle splitting with React.lazy and Suspense allows you to load components on demand, dramatically reducing initial load time.\n\n## Conclusion\n\nPerformance optimization is most effective when driven by measurement. Profile first, optimize the biggest bottlenecks, then measure again.`,
    tags: ['React', 'Performance', 'Optimization'],
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300',
    published: true,
  },
];

class DatabaseStorage implements IStorage {
  async createContact(insertContact: InsertContact): Promise<Contact> {
    const [contact] = await db
      .insert(contacts)
      .values(insertContact)
      .returning();
    return contact;
  }

  async getContacts(): Promise<Contact[]> {
    return db.select().from(contacts).orderBy(desc(contacts.createdAt));
  }

  async getExperiences(): Promise<Experience[]> {
    return EXPERIENCES;
  }
  async getProjects(): Promise<Project[]> {
    return PROJECTS;
  }
  async getTestimonials(): Promise<Testimonial[]> {
    return TESTIMONIALS;
  }

  async getBlogPosts(): Promise<BlogPost[]> {
    await this.seedIfEmpty();
    return db.select().from(blogPosts).orderBy(desc(blogPosts.createdAt));
  }

  async getBlogPost(id: string): Promise<BlogPost | undefined> {
    const [post] = await db
      .select()
      .from(blogPosts)
      .where(eq(blogPosts.id, id));
    return post;
  }

  async createBlogPost(post: InsertBlogPost): Promise<BlogPost> {
    const wordCount = post.content!.trim().split(/\s+/).length;
    const minutes = Math.max(1, Math.round(wordCount / 200));
    const date = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
    const [created] = await db
      .insert(blogPosts)
      .values({
        ...post,
        date,
        readTime: `${minutes} min read`,
      })
      .returning();
    return created;
  }

  async updateBlogPost(
    id: string,
    updates: Partial<InsertBlogPost>,
  ): Promise<BlogPost | undefined> {
    const [updated] = await db
      .update(blogPosts)
      .set(updates)
      .where(eq(blogPosts.id, id))
      .returning();
    return updated;
  }

  async deleteBlogPost(id: string): Promise<boolean> {
    const result = await db
      .delete(blogPosts)
      .where(eq(blogPosts.id, id))
      .returning();
    return result.length > 0;
  }

  async getComments(postId: string): Promise<Comment[]> {
    return db
      .select()
      .from(comments)
      .where(eq(comments.postId, postId))
      .orderBy(desc(comments.createdAt));
  }

  async createComment(insertComment: InsertComment): Promise<Comment> {
    const date = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
    const [comment] = await db
      .insert(comments)
      .values({ ...insertComment, date })
      .returning();
    return comment;
  }

  async getReactions(postId: string): Promise<Reaction[]> {
    return db.select().from(reactions).where(eq(reactions.postId, postId));
  }

  async addReaction(postId: string, emoji: string): Promise<Reaction> {
    const [existing] = await db
      .select()
      .from(reactions)
      .where(and(eq(reactions.postId, postId), eq(reactions.emoji, emoji)));

    if (existing) {
      const [updated] = await db
        .update(reactions)
        .set({ count: existing.count + 1 })
        .where(eq(reactions.id, existing.id))
        .returning();
      return updated;
    }

    const [created] = await db
      .insert(reactions)
      .values({ id: randomUUID(), postId, emoji, count: 1 })
      .returning();
    return created;
  }

  async getResume(): Promise<string> {
    return 'http://localhost:3000/oluyinka-abubakar-resume.pdf';
  }

  async getSkills(): Promise<string[]> {
    return [
      'Leadership & Team Management',
      'System Architecture & Design',
      'Cloud Computing (AWS, Azure)',
      'Microservices & Distributed Systems',
      'Performance Optimization',
      'Mentorship & Coaching',
    ];
  }

  private async seedIfEmpty(): Promise<void> {
    const existing = await db.select().from(blogPosts).limit(1);
    if (existing.length > 0) return;

    for (const post of SEED_POSTS) {
      const wordCount = post.content.trim().split(/\s+/).length;
      const minutes = Math.max(1, Math.round(wordCount / 200));
      await db.insert(blogPosts).values({
        ...post,
        date: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }),
        readTime: `${minutes} min read`,
      });
    }
  }
}

export const storage = new DatabaseStorage();
