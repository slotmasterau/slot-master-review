import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Trophy, Zap, Star, ShieldCheck } from "lucide-react";
import { useSlots } from "@/hooks/use-slots";
import { useCasinos } from "@/hooks/use-casinos";
import { usePosts } from "@/hooks/use-posts";
import { Button } from "@/components/ui/button";
import { StarRating } from "@/components/StarRating";

export default function HomePage() {
  const { data: featuredSlots } = useSlots({ featured: true, limit: 3 });
  const { data: topCasinos } = useCasinos({ featured: true, limit: 3 });
  const { data: recentPosts } = usePosts();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 bg-background z-0">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
          <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-background to-transparent" />
          <div className="absolute top-20 right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-50 animate-pulse" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-6">
                  #1 Trusted Casino Review Platform
                </span>
                <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6 text-white text-balance">
                  Slot Master <span className="text-gradient-gold">AU</span>
                </h1>
                <p className="text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed">
                  Expert reviews, RTP analysis, and exclusive bonuses. We cut through the noise to bring you the best gaming experiences.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/casinos">
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 h-14 rounded-xl text-lg w-full sm:w-auto">
                      Find Best Casinos
                    </Button>
                  </Link>
                  <Link href="/slots">
                    <Button size="lg" variant="outline" className="border-white/10 hover:bg-white/5 text-white h-14 rounded-xl text-lg w-full sm:w-auto gap-2">
                      Browse Slots <ArrowRight className="w-5 h-5" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative w-[400px] h-[400px]">
                {/* Decorative outer glow */}
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-[100px] animate-pulse" />
                
                {/* The Logo "Seal" in the position indicated by the red circle in the user's photo */}
                <div className="relative w-full h-full rounded-full border border-primary/20 p-8 bg-black/40 backdrop-blur-sm flex items-center justify-center">
                  <img 
                    src="/logo.png" 
                    alt="Slot Master AU" 
                    className="w-full h-full object-contain rounded-full drop-shadow-[0_0_30px_rgba(255,215,0,0.5)]"
                  />
                  {/* Certified Seal Overlay */}
                  <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground px-4 py-1.5 rounded-full font-bold text-[10px] tracking-tighter shadow-2xl border-2 border-background transform rotate-12 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" />
                    CERTIFIED SEAL
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Slots Section */}
      <section className="py-24 bg-card/30 border-y border-white/5">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-display mb-4">Hot Right Now</h2>
              <p className="text-muted-foreground">The highest paying slots trending this week.</p>
            </div>
            <Link href="/slots" className="hidden md:flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium">
              View All Slots <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredSlots?.map((slot, idx) => (
              <motion.div
                key={slot.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <Link href={`/slots/${slot.slug}`} className="group block h-full">
                  <div className="bg-card rounded-2xl overflow-hidden border border-white/5 hover:border-primary/50 transition-all duration-300 h-full flex flex-col">
                    <div className="relative aspect-video overflow-hidden">
                      {slot.imageUrl ? (
                        <img 
                          src={slot.imageUrl} 
                          alt={slot.title} 
                          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                        />
                      ) : (
                        <div className="w-full h-full bg-muted flex items-center justify-center">
                          <Zap className="w-12 h-12 text-muted-foreground/50" />
                        </div>
                      )}
                      <div className="absolute top-4 right-4 bg-black/80 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary border border-primary/20">
                        RTP: {slot.rtp}
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="text-xs font-bold text-primary/80 mb-2 uppercase tracking-wider">{slot.provider}</div>
                      <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{slot.title}</h3>
                      <div className="mt-auto pt-4 flex items-center justify-between border-t border-white/5">
                        <StarRating rating={slot.rating} size="sm" />
                        <span className="text-xs text-muted-foreground font-medium">{slot.volatility} Volatility</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Casinos Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display mb-4">Premium Casino Partners</h2>
            <p className="text-muted-foreground">Secure, licensed, and thoroughly vetted by our experts.</p>
          </div>

          <div className="space-y-6">
            {topCasinos?.map((casino, idx) => (
              <motion.div
                key={casino.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl p-6 border border-white/5 hover:border-primary/30 transition-colors flex flex-col md:flex-row items-center gap-6 md:gap-8"
              >
                <div className="w-full md:w-48 h-24 bg-white/5 rounded-xl flex items-center justify-center shrink-0 overflow-hidden">
                  {casino.imageUrl ? (
                    <img src={casino.imageUrl} alt={casino.title} className="w-full h-full object-cover" />
                  ) : (
                    <Trophy className="w-10 h-10 text-primary/50" />
                  )}
                </div>
                
                <div className="flex-grow text-center md:text-left">
                  <h3 className="text-xl font-bold mb-2">{casino.title}</h3>
                  <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-3">
                    {/* Mock Pros from JSON */}
                    {Array.isArray(casino.pros) && casino.pros.slice(0, 2).map((pro: string, i) => (
                      <span key={i} className="text-xs px-2 py-1 rounded bg-green-500/10 text-green-400 border border-green-500/20">
                        {pro}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col items-center gap-2 shrink-0 w-full md:w-auto">
                  <StarRating rating={casino.rating} size="lg" />
                  <div className="flex gap-3 w-full">
                    <Link href={`/casinos/${casino.slug}`} className="flex-1">
                      <Button variant="outline" className="w-full border-white/10 hover:bg-white/5">Read Review</Button>
                    </Link>
                    <a href={casino.affiliateLink || "#"} target="_blank" rel="noopener noreferrer" className="flex-1">
                      <Button className="w-full bg-primary text-primary-foreground font-bold hover:bg-primary/90">Play Now</Button>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Posts Section */}
      <section className="py-24 bg-card/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-display mb-12">Latest Strategies & News</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentPosts?.slice(0, 3).map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`} className="group">
                <article className="h-full flex flex-col">
                  <div className="aspect-[4/3] rounded-2xl bg-muted overflow-hidden mb-6 relative">
                    {post.imageUrl ? (
                      <img src={post.imageUrl} alt={post.title} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 bg-white/5" />
                    ) : (
                      <div className="w-full h-full bg-white/5 flex items-center justify-center">
                        <Star className="w-8 h-8 text-muted-foreground" />
                      </div>
                    )}
                    <div className="absolute top-4 left-4 bg-background/90 backdrop-blur px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider">
                      {post.category}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground line-clamp-3 mb-4 flex-grow">
                    {post.metaDescription}
                  </p>
                  <div className="flex items-center text-sm text-primary font-medium mt-auto">
                    Read Article <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
