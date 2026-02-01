import { useState } from "react";
import { useCasinos } from "@/hooks/use-casinos";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Trophy, ShieldCheck, Zap, Search } from "lucide-react";
import { StarRating } from "@/components/StarRating";
import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";
import { Input } from "@/components/ui/input";

export default function CasinosPage() {
  const { data: casinos, isLoading } = useCasinos();
  const [search, setSearch] = useState("");

  const filteredCasinos = casinos?.filter(casino => 
    casino.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-24 pb-24">
      <Helmet>
        <title>Top Online Casinos - SlotMaster</title>
        <meta name="description" content="Read our reviews of the best online casinos. Licensed, secure, and thoroughly tested." />
      </Helmet>

      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Top Casinos</h1>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Our experts have vetted dozens of platforms to bring you only the most reliable 
              and rewarding online casinos. Licensed, safe, and fair.
            </p>
          </div>
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search casinos..." 
              className="pl-10 bg-card border-white/10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-32 bg-white/5 animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            {filteredCasinos?.map((casino, idx) => (
              <motion.div
                key={casino.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-card rounded-2xl p-6 border border-white/5 hover:border-primary/30 transition-colors flex flex-col md:flex-row items-center gap-6 md:gap-8"
              >
                <div className="w-full md:w-48 h-24 bg-white/5 rounded-xl flex items-center justify-center shrink-0 overflow-hidden">
                  {casino.imageUrl ? (
                    <img 
                      src={casino.imageUrl} 
                      alt={casino.title} 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Trophy className="w-10 h-10 text-primary/50" />
                  )}
                </div>
                
                <div className="flex-grow text-center md:text-left">
                  <h3 className="text-xl font-bold mb-2">{casino.title}</h3>
                  <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-3">
                    {Array.isArray(casino.pros) && casino.pros.slice(0, 3).map((pro: string, i) => (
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
                      <Button className="w-full bg-primary text-primary-foreground font-bold">Play Now</Button>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
