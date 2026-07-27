import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useLocation } from 'wouter';
import { Helmet } from 'react-helmet-async';
import Navigation from '@/components/layout/navigation';
import Footer from '@/components/layout/footer';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowRight, Search, Tag } from 'lucide-react';
import type { BlogPost } from '@shared/schema';

export default function BlogPage() {
  const [, navigate] = useLocation();
  const [search, setSearch] = useState('');
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const { data: posts, isLoading } = useQuery<BlogPost[]>({
    queryKey: ['/api/blog'],
  });

  const published = posts?.filter((p) => p.published) ?? [];

  const allTags = Array.from(new Set(published.flatMap((p) => p.tags)));

  const filtered = published.filter((post) => {
    const matchesSearch =
      !search ||
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(search.toLowerCase());
    const matchesTag = !activeTag || post.tags.includes(activeTag);
    return matchesSearch && matchesTag;
  });

  return (
    <div className='min-h-screen bg-background'>
      <Helmet>
        <title>
          Technical Blog - Oluyinka Abubakar | Engineering Lead · MTN Nigeria
        </title>
        <meta
          name='description'
          content="Read Oluyinka Abubakar's insights on software engineering, leadership, microservices architecture, React performance, and team management best practices."
        />
        <meta
          property='og:title'
          content='Technical Blog - Oluyinka Abubakar'
        />
        <meta
          property='og:description'
          content='Expert insights on building resilient microservices, leading high-performance teams, and React optimization techniques.'
        />
        <meta property='og:type' content='website' />
        <link rel='canonical' href='/blog' />
      </Helmet>
      <Navigation />
      <main className='pt-16'>
        <section className='py-16 bg-muted/30'>
          <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
            <div className='text-center mb-10'>
              <h1 className='text-4xl md:text-5xl font-bold mb-4'>
                Technical Blog
              </h1>
              <p className='text-xl text-muted-foreground max-w-2xl mx-auto'>
                Sharing insights on software engineering, leadership, and
                technology
              </p>
            </div>

            <div className='flex flex-col sm:flex-row gap-4 mb-8 max-w-2xl mx-auto'>
              <div className='relative flex-1'>
                <Search className='absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground' />
                <Input
                  placeholder='Search posts...'
                  className='pl-9'
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            {allTags.length > 0 && (
              <div className='flex flex-wrap gap-2 justify-center mb-10'>
                <button
                  onClick={() => setActiveTag(null)}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-sm border transition-colors ${
                    !activeTag
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'border-border hover:bg-muted'
                  }`}
                >
                  All
                </button>
                {allTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-sm border transition-colors ${
                      activeTag === tag
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'border-border hover:bg-muted'
                    }`}
                  >
                    <Tag className='h-3 w-3' />
                    {tag}
                  </button>
                ))}
              </div>
            )}

            {isLoading ? (
              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Skeleton key={i} className='h-96 w-full' />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className='text-center py-20 text-muted-foreground'>
                <p className='text-lg mb-2'>No posts found.</p>
                <Button
                  variant='ghost'
                  onClick={() => {
                    setSearch('');
                    setActiveTag(null);
                  }}
                >
                  Clear filters
                </Button>
              </div>
            ) : (
              <>
                <p className='text-sm text-muted-foreground mb-6'>
                  {filtered.length} post{filtered.length !== 1 ? 's' : ''}
                  {activeTag && (
                    <>
                      {' '}
                      tagged <strong>{activeTag}</strong>
                    </>
                  )}
                  {search && (
                    <>
                      {' '}
                      matching <strong>"{search}"</strong>
                    </>
                  )}
                </p>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                  {filtered.map((post) => (
                    <Card
                      key={post.id}
                      className='card-hover overflow-hidden cursor-pointer group'
                      onClick={() => navigate(`/blog/${post.id}`)}
                    >
                      {post.image && (
                        <img
                          src={post.image}
                          alt={post.title}
                          className='w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300'
                        />
                      )}
                      <CardContent className='p-6'>
                        <div className='flex items-center text-sm text-muted-foreground mb-3'>
                          <span>{post.date}</span>
                          <span className='mx-2'>•</span>
                          <span>{post.readTime}</span>
                        </div>
                        <h2 className='text-xl font-bold mb-3 group-hover:text-primary transition-colors duration-200 line-clamp-2'>
                          {post.title}
                        </h2>
                        <p className='text-muted-foreground mb-4 line-clamp-3'>
                          {post.excerpt}
                        </p>
                        <div className='flex flex-wrap gap-2 mb-4'>
                          {post.tags.map((tag) => (
                            <Badge
                              key={tag}
                              variant='outline'
                              className='text-xs cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors'
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveTag(tag);
                              }}
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <Button
                          variant='ghost'
                          className='p-0 h-auto font-medium text-primary hover:text-primary/80'
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/blog/${post.id}`);
                          }}
                        >
                          Read More <ArrowRight className='ml-1 h-4 w-4' />
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
