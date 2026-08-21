import { useParams, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { BlogPost } from "@shared/schema";
import Navigation from "@/components/layout/navigation";
import Footer from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Clock, Calendar } from "lucide-react";

function renderMarkdown(text: string): string {
  return text
    .replace(
      /^## (.+)$/gm,
      '<h2 class="text-2xl font-bold mt-8 mb-3">$1</h2>',
    )
    .replace(
      /^### (.+)$/gm,
      '<h3 class="text-xl font-bold mt-6 mb-2">$1</h3>',
    )
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(
      /`(.+?)`/g,
      '<code class="bg-muted px-1 py-0.5 rounded text-sm font-mono">$1</code>',
    )
    .replace(/\n\n/g, '</p><p class="mb-4">')
    .replace(/^/, '<p class="mb-4">')
    .replace(/$/, "</p>");
}

export default function BlogPostPage() {
  const params = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const postId = params.id;

  const { data: post, isLoading: postLoading } = useQuery<BlogPost>({
    queryKey: ["/api/blog", postId],
    queryFn: async () => {
      const response = await fetch(`/api/blog/${postId}`);

      if (!response.ok) {
        throw new Error("Post not found");
      }

      return response.json();
    },
  });

  if (postLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />

        <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Skeleton className="h-8 w-32 mb-8" />
          <Skeleton className="h-64 w-full mb-6" />
          <Skeleton className="h-10 w-3/4 mb-4" />
          <Skeleton className="h-6 w-1/2 mb-8" />

          {[1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} className="h-5 w-full mb-3" />
          ))}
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

          <Button
            onClick={() => navigate("/blog")}
            variant="outline"
          >
            Back to Blog
          </Button>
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
          <ArrowLeft className="h-4 w-4" />
          Back to Blog
        </Button>

        {post.image && (
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-64 object-cover rounded-xl mb-8"
          />
        )}

        <div className="mb-6">
          <div className="flex flex-wrap gap-2 mb-3">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>

          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            {post.title}
          </h1>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {post.date}
            </span>

            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {post.readTime}
            </span>
          </div>
        </div>

        <div
          className="prose prose-sm max-w-none dark:prose-invert text-foreground leading-relaxed"
          dangerouslySetInnerHTML={{
            __html: renderMarkdown(post.content || post.excerpt),
          }}
        />
      </main>

      <Footer />
    </div>
  );
}
