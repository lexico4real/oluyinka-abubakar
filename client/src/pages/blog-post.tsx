import { useParams, useLocation } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { BlogPost, Comment, Reaction } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import Navigation from "@/components/layout/navigation";
import Footer from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { ArrowLeft, MessageSquare, Clock, Calendar } from "lucide-react";

const commentFormSchema = z.object({
  author: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  content: z.string().min(3, "Comment must be at least 3 characters"),
});
type CommentFormValues = z.infer<typeof commentFormSchema>;

const REACTION_EMOJIS = [
  { emoji: "👍", label: "Like" },
  { emoji: "❤️", label: "Love" },
  { emoji: "🔥", label: "Fire" },
  { emoji: "🚀", label: "Rocket" },
  { emoji: "💡", label: "Insightful" },
  { emoji: "👏", label: "Clap" },
];

function renderMarkdown(text: string): string {
  return text
    .replace(/^## (.+)$/gm, '<h2 class="text-2xl font-bold mt-8 mb-3">$1</h2>')
    .replace(/^### (.+)$/gm, '<h3 class="text-xl font-bold mt-6 mb-2">$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code class="bg-muted px-1 py-0.5 rounded text-sm font-mono">$1</code>')
    .replace(/\n\n/g, '</p><p class="mb-4">')
    .replace(/^/, '<p class="mb-4">')
    .replace(/$/, '</p>');
}

export default function BlogPostPage() {
  const params = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const postId = params.id;

  const { data: post, isLoading: postLoading } = useQuery<BlogPost>({
    queryKey: ["/api/blog", postId],
    queryFn: () => fetch(`/api/blog/${postId}`).then(r => {
      if (!r.ok) throw new Error("Post not found");
      return r.json();
    }),
  });

  const { data: comments, isLoading: commentsLoading } = useQuery<Comment[]>({
    queryKey: ["/api/blog", postId, "comments"],
    queryFn: () => fetch(`/api/blog/${postId}/comments`).then(r => r.json()),
  });

  const { data: reactions } = useQuery<Reaction[]>({
    queryKey: ["/api/blog", postId, "reactions"],
    queryFn: () => fetch(`/api/blog/${postId}/reactions`).then(r => r.json()),
  });

  const reactionMutation = useMutation({
    mutationFn: (emoji: string) =>
      apiRequest("POST", `/api/blog/${postId}/reactions`, { emoji }).then(r => r.json()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/blog", postId, "reactions"] });
    },
  });

  const commentForm = useForm<CommentFormValues>({
    resolver: zodResolver(commentFormSchema),
    defaultValues: { author: "", email: "", content: "" },
  });

  const commentMutation = useMutation({
    mutationFn: (data: CommentFormValues) =>
      apiRequest("POST", `/api/blog/${postId}/comments`, { ...data, postId }).then(r => r.json()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/blog", postId, "comments"] });
      commentForm.reset();
      toast({ title: "Comment posted!", description: "Your comment has been added." });
    },
    onError: () => toast({ title: "Failed to post comment", variant: "destructive" }),
  });

  const getReactionCount = (emoji: string) =>
    reactions?.find(r => r.emoji === emoji)?.count ?? 0;

  if (postLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Skeleton className="h-8 w-32 mb-8" />
          <Skeleton className="h-64 w-full mb-6" />
          <Skeleton className="h-10 w-3/4 mb-4" />
          <Skeleton className="h-6 w-1/2 mb-8" />
          {[1, 2, 3, 4, 5].map(i => <Skeleton key={i} className="h-5 w-full mb-3" />)}
        </main>
        <Footer />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h1 className="text-2xl font-bold mb-4">Post not found</h1>
          <Button onClick={() => navigate("/blog")} variant="outline">Back to Blog</Button>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Button
          variant="ghost"
          onClick={() => navigate("/blog")}
          className="mb-6 gap-2 -ml-2 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Blog
        </Button>

        {post.image && (
          <img src={post.image} alt={post.title} className="w-full h-64 object-cover rounded-xl mb-8" />
        )}

        <div className="mb-6">
          <div className="flex flex-wrap gap-2 mb-3">
            {post.tags.map(tag => (
              <Badge key={tag} variant="secondary">{tag}</Badge>
            ))}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{post.title}</h1>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><Calendar className="h-4 w-4" />{post.date}</span>
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{post.readTime}</span>
          </div>
        </div>

        <div
          className="prose prose-sm max-w-none dark:prose-invert text-foreground leading-relaxed mb-10"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content || post.excerpt) }}
        />

        <div className="border-t border-border pt-8 mb-10">
          <h3 className="text-sm font-semibold text-muted-foreground mb-4 uppercase tracking-wide">Reactions</h3>
          <div className="flex flex-wrap gap-3">
            {REACTION_EMOJIS.map(({ emoji, label }) => (
              <button
                key={emoji}
                onClick={() => reactionMutation.mutate(emoji)}
                title={label}
                className="flex items-center gap-1.5 px-3 py-2 rounded-full border border-border bg-muted/50 hover:bg-muted hover:scale-105 transition-all duration-150 text-sm font-medium select-none"
              >
                <span className="text-lg leading-none">{emoji}</span>
                {getReactionCount(emoji) > 0 && (
                  <span className="text-muted-foreground">{getReactionCount(emoji)}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            Comments
            {(comments?.length ?? 0) > 0 && (
              <span className="text-muted-foreground font-normal text-base">({comments!.length})</span>
            )}
          </h3>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-base">Leave a Comment</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...commentForm}>
                <form onSubmit={commentForm.handleSubmit((v) => commentMutation.mutate(v))} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField control={commentForm.control} name="author" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name *</FormLabel>
                        <FormControl><Input placeholder="Your name" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={commentForm.control} name="email" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email (optional)</FormLabel>
                        <FormControl><Input placeholder="your@email.com" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>
                  <FormField control={commentForm.control} name="content" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Comment *</FormLabel>
                      <FormControl><Textarea placeholder="Share your thoughts..." rows={4} {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <Button type="submit" disabled={commentMutation.isPending}>
                    {commentMutation.isPending ? "Posting..." : "Post Comment"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          <div className="space-y-4">
            {commentsLoading ? (
              [1, 2].map(i => <Skeleton key={i} className="h-24 w-full" />)
            ) : comments?.length === 0 ? (
              <p className="text-muted-foreground text-center py-6">
                No comments yet. Be the first to share your thoughts!
              </p>
            ) : (
              comments?.map(comment => (
                <Card key={comment.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
                          {comment.author.charAt(0).toUpperCase()}
                        </div>
                        <span className="font-semibold text-sm">{comment.author}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{comment.date}</span>
                    </div>
                    <p className="text-sm text-foreground leading-relaxed pl-10">{comment.content}</p>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
