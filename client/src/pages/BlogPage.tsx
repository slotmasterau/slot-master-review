import { usePosts } from "@/hooks/use-posts";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Newspaper, ArrowRight, Star } from "lucide-react";
import { Helmet } from "react-helmet-async";

export default function BlogPage() {
  const { data: posts, isLoading } = usePosts();

  return (
    <div className="min-h-screen pt-24 pb-24">
      <Helmet>
        <title>Strategy Guides & Casino News - SlotMaster</title>
        <meta name="description" content="Learn how to play better with our expert strategy guides and stay updated with casino news." />
      </Helmet>

      <div className="container mx-auto px-4">
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Strategy & News</h1>
          <p className="text-muted-foreground text-lg">
            Expert insights, gaming strategies, and the latest updates from the world of online gambling.
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="aspect-[4/3] bg-white/5 animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts?.map((post, idx) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <Link href={`/blog/${post.slug}`} className="group block h-full">
                  <article className="bg-card rounded-2xl overflow-hidden border border-white/5 hover:border-primary/50 transition-all duration-300 h-full flex flex-col">
                    <div className="aspect-[4/3] relative overflow-hidden bg-muted">
                      {post.imageUrl ? (
                        <img 
                          src={post.imageUrl} 
                          alt={post.title} 
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 bg-white/5" 
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Newspaper className="w-12 h-12 text-muted-foreground/30" />
                        </div>
                      )}
                      <div className="absolute top-4 left-4 bg-background/90 backdrop-blur px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider border border-white/10">
                        {post.category}
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-muted-foreground text-sm line-clamp-3 mb-6">
                        {post.metaDescription}
                      </p>
                      <div className="mt-auto flex items-center text-sm text-primary font-medium">
                        Read More <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </article>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
