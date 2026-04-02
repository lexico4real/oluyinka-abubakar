import { useState } from "react";
import { useLocation } from "wouter";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { insertBlogPostSchema, type BlogPost } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import Navigation from "@/components/layout/navigation";
import Footer from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";
import { PlusCircle, Trash2, Edit3, Eye, EyeOff, LogOut, Lock } from "lucide-react";

const loginSchema = z.object({ password: z.string().min(1, "Password required") });

const postFormSchema = insertBlogPostSchema.extend({
  tagsInput: z.string().optional(),
}).omit({ tags: true });

type PostFormValues = z.infer<typeof postFormSchema>;

function LoginForm({ onLogin }: { onLogin: (token: string) => void }) {
  const { toast } = useToast();
  const form = useForm({ resolver: zodResolver(loginSchema), defaultValues: { password: "" } });

  const loginMutation = useMutation({
    mutationFn: async (data: { password: string }) => {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      return res.json();
    },
    onSuccess: (data) => {
      if (data.success) {
        localStorage.setItem("admin-token", data.token);
        onLogin(data.token);
        toast({ title: "Logged in successfully" });
      } else {
        toast({ title: "Invalid password", variant: "destructive" });
      }
    },
    onError: () => toast({ title: "Login failed", variant: "destructive" }),
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-2">
            <Lock className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-2xl">Admin Login</CardTitle>
          <p className="text-muted-foreground text-sm">Enter the admin password to manage blog posts</p>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit((v) => loginMutation.mutate(v))} className="space-y-4">
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="Enter admin password" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={loginMutation.isPending}>
                {loginMutation.isPending ? "Logging in..." : "Login"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}

function PostForm({
  defaultValues,
  onSubmit,
  isPending,
  onCancel,
  submitLabel,
}: {
  defaultValues: Partial<PostFormValues & { tags: string[] }>;
  onSubmit: (values: PostFormValues & { tags: string[] }) => void;
  isPending: boolean;
  onCancel: () => void;
  submitLabel: string;
}) {
  const form = useForm<PostFormValues>({
    resolver: zodResolver(postFormSchema),
    defaultValues: {
      title: defaultValues.title || "",
      excerpt: defaultValues.excerpt || "",
      content: defaultValues.content || "",
      image: defaultValues.image || "",
      published: defaultValues.published ?? false,
      tagsInput: (defaultValues.tags || []).join(", "),
    },
  });

  const handleSubmit = (values: PostFormValues) => {
    const tags = (values.tagsInput || "")
      .split(",")
      .map(t => t.trim())
      .filter(Boolean);
    onSubmit({ ...values, tags });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-5">
        <FormField control={form.control} name="title" render={({ field }) => (
          <FormItem>
            <FormLabel>Title</FormLabel>
            <FormControl><Input placeholder="Post title" {...field} /></FormControl>
            <FormMessage />
          </FormItem>
        )} />

        <FormField control={form.control} name="excerpt" render={({ field }) => (
          <FormItem>
            <FormLabel>Excerpt</FormLabel>
            <FormControl><Textarea placeholder="Short summary shown on the blog listing..." rows={3} {...field} /></FormControl>
            <FormMessage />
          </FormItem>
        )} />

        <FormField control={form.control} name="content" render={({ field }) => (
          <FormItem>
            <FormLabel>Content (Markdown supported)</FormLabel>
            <FormControl>
              <Textarea
                placeholder={"## Introduction\n\nWrite your post content here...\n\n## Section\n\nMore content..."}
                rows={14}
                className="font-mono text-sm"
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )} />

        <FormField control={form.control} name="image" render={({ field }) => (
          <FormItem>
            <FormLabel>Cover Image URL</FormLabel>
            <FormControl><Input placeholder="https://images.unsplash.com/..." {...field} /></FormControl>
            <FormMessage />
          </FormItem>
        )} />

        <FormField control={form.control} name="tagsInput" render={({ field }) => (
          <FormItem>
            <FormLabel>Tags (comma-separated)</FormLabel>
            <FormControl><Input placeholder="React, Performance, TypeScript" {...field} /></FormControl>
            <FormMessage />
          </FormItem>
        )} />

        <FormField control={form.control} name="published" render={({ field }) => (
          <FormItem className="flex items-center gap-3">
            <FormControl>
              <Switch checked={field.value} onCheckedChange={field.onChange} />
            </FormControl>
            <FormLabel className="!mt-0">Publish immediately</FormLabel>
          </FormItem>
        )} />

        <div className="flex gap-3 pt-2">
          <Button type="submit" disabled={isPending}>
            {isPending ? "Saving..." : submitLabel}
          </Button>
          <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
        </div>
      </form>
    </Form>
  );
}

function AdminDashboard({ token }: { token: string }) {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [showNewForm, setShowNewForm] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);

  const { data: posts, isLoading } = useQuery<BlogPost[]>({ queryKey: ["/api/blog"] });

  const adminFetch = (method: string, url: string, data?: any) =>
    fetch(url, {
      method,
      headers: { "Content-Type": "application/json", "x-admin-token": token },
      body: data ? JSON.stringify(data) : undefined,
    }).then(r => r.json());

  const createMutation = useMutation({
    mutationFn: (data: any) => adminFetch("POST", "/api/blog", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/blog"] });
      setShowNewForm(false);
      toast({ title: "Post created!" });
    },
    onError: () => toast({ title: "Failed to create post", variant: "destructive" }),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => adminFetch("PATCH", `/api/blog/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/blog"] });
      setEditingPost(null);
      toast({ title: "Post updated!" });
    },
    onError: () => toast({ title: "Failed to update post", variant: "destructive" }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => adminFetch("DELETE", `/api/blog/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/blog"] });
      toast({ title: "Post deleted" });
    },
    onError: () => toast({ title: "Failed to delete post", variant: "destructive" }),
  });

  const handleLogout = () => {
    localStorage.removeItem("admin-token");
    navigate("/blog");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Blog Admin</h1>
            <p className="text-muted-foreground mt-1">Manage your blog posts</p>
          </div>
          <div className="flex gap-3">
            <Button onClick={() => { setShowNewForm(true); setEditingPost(null); }} className="gap-2">
              <PlusCircle className="h-4 w-4" /> New Post
            </Button>
            <Button variant="outline" onClick={handleLogout} className="gap-2">
              <LogOut className="h-4 w-4" /> Logout
            </Button>
          </div>
        </div>

        {showNewForm && !editingPost && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Create New Post</CardTitle>
            </CardHeader>
            <CardContent>
              <PostForm
                defaultValues={{}}
                onSubmit={(values) => createMutation.mutate(values)}
                isPending={createMutation.isPending}
                onCancel={() => setShowNewForm(false)}
                submitLabel="Create Post"
              />
            </CardContent>
          </Card>
        )}

        {editingPost && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Edit Post</CardTitle>
            </CardHeader>
            <CardContent>
              <PostForm
                defaultValues={editingPost}
                onSubmit={(values) => updateMutation.mutate({ id: editingPost.id, data: values })}
                isPending={updateMutation.isPending}
                onCancel={() => setEditingPost(null)}
                submitLabel="Save Changes"
              />
            </CardContent>
          </Card>
        )}

        <div className="space-y-4">
          <h2 className="text-xl font-semibold">All Posts ({posts?.length ?? 0})</h2>
          {isLoading ? (
            [1, 2, 3].map(i => <Skeleton key={i} className="h-24 w-full" />)
          ) : posts?.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center text-muted-foreground">
                No posts yet. Create your first one!
              </CardContent>
            </Card>
          ) : (
            posts?.map(post => (
              <Card key={post.id} className="group">
                <CardContent className="p-5 flex items-start gap-4">
                  {post.image && (
                    <img src={post.image} alt={post.title} className="w-24 h-16 object-cover rounded flex-shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold truncate">{post.title}</h3>
                      {post.published ? (
                        <Badge variant="default" className="text-xs shrink-0">Published</Badge>
                      ) : (
                        <Badge variant="secondary" className="text-xs shrink-0">Draft</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-1">{post.excerpt}</p>
                    <div className="flex gap-1 mt-2 flex-wrap">
                      {post.tags.map(tag => (
                        <Badge key={tag} variant="outline" className="text-xs">{tag}</Badge>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{post.date} · {post.readTime}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Button
                      size="icon"
                      variant="ghost"
                      title="View post"
                      onClick={() => navigate(`/blog/${post.id}`)}
                    >
                      {post.published ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      title="Edit post"
                      onClick={() => { setEditingPost(post); setShowNewForm(false); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                    >
                      <Edit3 className="h-4 w-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      title="Delete post"
                      className="text-destructive hover:text-destructive"
                      disabled={deleteMutation.isPending}
                      onClick={() => {
                        if (confirm(`Delete "${post.title}"?`)) deleteMutation.mutate(post.id);
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function AdminPage() {
  const [token, setToken] = useState<string | null>(
    () => localStorage.getItem("admin-token")
  );

  if (!token) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <LoginForm onLogin={setToken} />
        <Footer />
      </div>
    );
  }

  return <AdminDashboard token={token} />;
}
