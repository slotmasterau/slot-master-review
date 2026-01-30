import { useParams } from "wouter";
import { usePost } from "@/hooks/use-posts";
import { Helmet } from "react-helmet-async";
import { Calendar, User, Tag, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function PostPage() {
  const { slug } = useParams();
  const { data: post, isLoading } = usePost(slug || "");

  if (isLoading) {
    return (
      <div className="min-h-screen pt-32 container mx-auto px-4">
        <div className="h-96 w-full bg-white/5 animate-pulse rounded-2xl"></div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen pt-32 container mx-auto px-4 text-center">
        <h1 className="text-3xl font-bold mb-4">Post Not Found</h1>
        <p className="text-muted-foreground">The article you are looking for does not exist.</p>
      </div>
    );
  }

  return (
    <article className="min-h-screen pt-24 pb-24">
      <Helmet>
        <title>{post.metaTitle || `${post.title} - SlotMaster`}</title>
        <meta name="description" content={post.metaDescription || ""} />
      </Helmet>

      <div className="container mx-auto px-4 max-w-4xl">
        <Link href="/blog" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Blog
        </Link>

        <header className="mb-12">
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
            <span className="flex items-center gap-1.5 bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              {post.category}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {new Date(post.createdAt || "").toLocaleDateString()}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-8 leading-tight">
            {post.title}
          </h1>
          {post.imageUrl && (
            <div className="aspect-[21/9] rounded-3xl overflow-hidden border border-white/5 mb-12 shadow-2xl bg-white/5">
              <img src={post.imageUrl} alt={post.title} className="w-full h-full object-contain" />
            </div>
          )}
        </header>

        <div className="prose prose-invert prose-lg max-w-none prose-headings:font-display prose-headings:text-white prose-p:text-muted-foreground prose-a:text-primary hover:prose-a:text-primary/80 transition-colors">
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>
      </div>
    </article>
  );
}
