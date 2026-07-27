import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema, insertBlogPostSchema, insertCommentSchema } from "@shared/schema";
import { sendContactNotification } from "./email";
import { z } from "zod";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";
const ADMIN_TOKEN = "portfolio-admin-token-" + Buffer.from(ADMIN_PASSWORD).toString("base64");

function isAdmin(req: any): boolean {
  const auth = req.headers["x-admin-token"];
  return auth === ADMIN_TOKEN;
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Admin login
  app.post("/api/admin/login", (req, res) => {
    const { password } = req.body;
    if (password === ADMIN_PASSWORD) {
      res.json({ success: true, token: ADMIN_TOKEN });
    } else {
      res.status(401).json({ success: false, message: "Invalid password" });
    }
  });

  // Contact form
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSchema.parse(req.body);
      await storage.createContact(validatedData);

      sendContactNotification(validatedData).catch(err =>
        console.error("[email] Failed to send notification:", err.message)
      );

      res.json({ success: true, message: "Thank you for your message! I'll get back to you soon." });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ success: false, message: "Invalid form data", errors: error.errors });
      } else {
        res.status(500).json({ success: false, message: "Failed to send message. Please try again." });
      }
    }
  });

  // Portfolio content
  app.get("/api/experiences", async (_req, res) => {
    try {
      res.json(await storage.getExperiences());
    } catch {
      res.status(500).json({ message: "Failed to fetch experiences" });
    }
  });

  app.get("/api/projects", async (_req, res) => {
    try {
      res.json(await storage.getProjects());
    } catch {
      res.status(500).json({ message: "Failed to fetch projects" });
    }
  });

  // Blog posts
  app.get("/api/blog", async (_req, res) => {
    try {
      res.json(await storage.getBlogPosts());
    } catch {
      res.status(500).json({ message: "Failed to fetch blog posts" });
    }
  });

  app.get("/api/blog/:id", async (req, res) => {
    try {
      const post = await storage.getBlogPost(req.params.id);
      if (!post) return res.status(404).json({ message: "Post not found" });
      res.json(post);
    } catch {
      res.status(500).json({ message: "Failed to fetch blog post" });
    }
  });

  app.post("/api/blog", async (req, res) => {
    if (!isAdmin(req)) return res.status(403).json({ message: "Unauthorized" });
    try {
      const data = insertBlogPostSchema.parse(req.body);
      const post = await storage.createBlogPost(data);
      res.json(post);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid post data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create post" });
      }
    }
  });

  app.patch("/api/blog/:id", async (req, res) => {
    if (!isAdmin(req)) return res.status(403).json({ message: "Unauthorized" });
    try {
      const data = insertBlogPostSchema.partial().parse(req.body);
      const post = await storage.updateBlogPost(req.params.id, data);
      if (!post) return res.status(404).json({ message: "Post not found" });
      res.json(post);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid post data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to update post" });
      }
    }
  });

  app.delete("/api/blog/:id", async (req, res) => {
    if (!isAdmin(req)) return res.status(403).json({ message: "Unauthorized" });
    try {
      const deleted = await storage.deleteBlogPost(req.params.id);
      if (!deleted) return res.status(404).json({ message: "Post not found" });
      res.json({ success: true });
    } catch {
      res.status(500).json({ message: "Failed to delete post" });
    }
  });

  // Comments
  app.get("/api/blog/:id/comments", async (req, res) => {
    try {
      res.json(await storage.getComments(req.params.id));
    } catch {
      res.status(500).json({ message: "Failed to fetch comments" });
    }
  });

  app.post("/api/blog/:id/comments", async (req, res) => {
    try {
      const data = insertCommentSchema.parse({ ...req.body, postId: req.params.id });
      const comment = await storage.createComment(data);
      res.json(comment);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid comment data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to post comment" });
      }
    }
  });

  // Reactions
  app.get("/api/blog/:id/reactions", async (req, res) => {
    try {
      res.json(await storage.getReactions(req.params.id));
    } catch {
      res.status(500).json({ message: "Failed to fetch reactions" });
    }
  });

  app.post("/api/blog/:id/reactions", async (req, res) => {
    try {
      const { emoji } = z.object({ emoji: z.string().min(1) }).parse(req.body);
      const reaction = await storage.addReaction(req.params.id, emoji);
      res.json(reaction);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid reaction data" });
      } else {
        res.status(500).json({ message: "Failed to add reaction" });
      }
    }
  });

  app.get("/api/testimonials", async (_req, res) => {
    try {
      res.json(await storage.getTestimonials());
    } catch {
      res.status(500).json({ message: "Failed to fetch testimonials" });
    }
  });

  app.get("/api/skills", async (_req, res) => {
    try {
      res.json(await storage.getSkills());
    } catch {
      res.status(500).json({ message: "Failed to fetch skills" });
    }
  });

  app.get("/api/resume", async (_req, res) => {
    try {
      const resume = await storage.getResume();
      res.json(resume);
    } catch {
      res.status(500).json({ message: "Failed to fetch resume" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
