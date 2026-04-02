import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Contact form submissions
export const contacts = pgTable("contacts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertContactSchema = createInsertSchema(contacts).pick({
  name: true,
  email: true,
  subject: true,
  message: true,
});

export type InsertContact = z.infer<typeof insertContactSchema>;
export type Contact = typeof contacts.$inferSelect;

// Portfolio data types (for static content management)
export const experienceSchema = z.object({
  id: z.string(),
  title: z.string(),
  company: z.string(),
  period: z.string(),
  description: z.string(),
  achievements: z.array(z.string()),
  technologies: z.array(z.string()),
});

export const projectSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  category: z.enum(['web', 'api', 'infrastructure', 'open-source']),
  technologies: z.array(z.string()),
  image: z.string(),
  demoUrl: z.string().optional(),
  githubUrl: z.string().optional(),
  featured: z.boolean().default(false),
});

export const blogPostSchema = z.object({
  id: z.string(),
  title: z.string(),
  excerpt: z.string(),
  content: z.string(),
  date: z.string(),
  readTime: z.string(),
  tags: z.array(z.string()),
  image: z.string(),
  published: z.boolean().default(true),
});

export const insertBlogPostSchema = blogPostSchema.omit({ id: true, date: true, readTime: true }).extend({
  tags: z.array(z.string()).default([]),
  image: z.string().default(""),
  published: z.boolean().default(false),
});

export const commentSchema = z.object({
  id: z.string(),
  postId: z.string(),
  author: z.string(),
  email: z.string().optional(),
  content: z.string(),
  date: z.string(),
});

export const insertCommentSchema = commentSchema.omit({ id: true, date: true });

export const reactionSchema = z.object({
  id: z.string(),
  postId: z.string(),
  emoji: z.string(),
  count: z.number().default(0),
});

export const testimonialSchema = z.object({
  id: z.string(),
  name: z.string(),
  role: z.string(),
  company: z.string(),
  quote: z.string(),
  image: z.string(),
  rating: z.number().min(1).max(5),
});

export type Experience = z.infer<typeof experienceSchema>;
export type Project = z.infer<typeof projectSchema>;
export type BlogPost = z.infer<typeof blogPostSchema>;
export type InsertBlogPost = z.infer<typeof insertBlogPostSchema>;
export type Comment = z.infer<typeof commentSchema>;
export type InsertComment = z.infer<typeof insertCommentSchema>;
export type Reaction = z.infer<typeof reactionSchema>;
export type Testimonial = z.infer<typeof testimonialSchema>;
