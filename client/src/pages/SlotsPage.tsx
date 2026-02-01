import { useState } from "react";
import { useSlots } from "@/hooks/use-slots";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Gamepad2, Star, Zap, Search, Calendar } from "lucide-react";
import { StarRating } from "@/components/StarRating";
import { Helmet } from "react-helmet-async";
import { Input } from "@/components/ui/input";

export default function SlotsPage() {
  const { data: slots, isLoading } = useSlots();
  const [search, setSearch] = useState("");

  const filteredSlots = slots?.filter(slot => 
    slot.title.toLowerCase().includes(search.toLowerCase()) ||
    slot.provider.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-24 pb-24">
      <Helmet>
        <title>Online Slot Reviews - Slot Master AU</title>
        <meta name="description" content="Discover the best online slots with high RTP, detailed reviews, and play demo games." />
      </Helmet>

      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Slot Reviews</h1>
            <p className="text-muted-foreground text-lg max-w-2xl">
              In-depth analysis of the latest and most popular online slots. 
              We check RTP, volatility, and bonus features to help you find the best games.
            </p>
          </div>
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search slots or providers..." 
              className="pl-10 bg-card border-white/10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="aspect-video bg-white/5 animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredSlots?.map((slot, idx) => (
              <motion.div
                key={slot.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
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
                          <Gamepad2 className="w-12 h-12 text-muted-foreground/50" />
                        </div>
                      )}
                      <div className="absolute top-4 right-4 bg-black/80 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary border border-primary/20">
                        RTP: {slot.rtp}
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex items-center justify-between mb-2">
                        <div className="text-xs font-bold text-primary/80 uppercase tracking-wider">{slot.provider}</div>
                        <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                          <Calendar className="w-3 h-3" />
                          {new Date(slot.createdAt).toLocaleDateString()}
                        </div>
                      </div>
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
        )}
      </div>
    </div>
  );
}
