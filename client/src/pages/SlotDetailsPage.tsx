import { useParams } from "wouter";
import { useSlot } from "@/hooks/use-slots";
import { StarRating } from "@/components/StarRating";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, BarChart3, Trophy, ArrowRight, Zap, Calendar } from "lucide-react";
import { Helmet } from "react-helmet-async";

export default function SlotDetailsPage() {
  const { slug } = useParams();
  const { data: slot, isLoading } = useSlot(slug || "");

  if (isLoading) {
    return (
      <div className="min-h-screen pt-32 container mx-auto px-4">
        <div className="h-96 w-full bg-white/5 animate-pulse rounded-2xl"></div>
      </div>
    );
  }

  if (!slot) {
    return (
      <div className="min-h-screen pt-32 container mx-auto px-4 text-center">
        <h1 className="text-3xl font-bold mb-4">Slot Not Found</h1>
        <p className="text-muted-foreground">The slot you are looking for does not exist.</p>
      </div>
    );
  }

  const pros = (slot.pros as string[]) || [];
  const cons = (slot.cons as string[]) || [];

  const handlePlayClick = () => {
    const links = ["https://mel77.com", "https://skygold98.com", "https://victoria77au.com"];
    const randomLink = links[Math.floor(Math.random() * links.length)];
    window.open(randomLink, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen pt-24 pb-24">
      <Helmet>
        <title>{slot.metaTitle || `${slot.title} Review - SlotMaster`}</title>
        <meta name="description" content={slot.metaDescription || ""} />
      </Helmet>

      {/* Header */}
      <div className="bg-card border-b border-white/5 pb-12 pt-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Image */}
            <div className="w-full md:w-1/4 rounded-2xl overflow-hidden shadow-2xl shadow-primary/10 border border-white/10 aspect-square relative group bg-white/5">
              {slot.imageUrl ? (
                <img src={slot.imageUrl} alt={slot.title} className="w-full h-full object-contain p-4" />
              ) : (
                <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground">
                  No Image
                </div>
              )}
              {/* Play Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                <Button 
                  size="lg" 
                  className="bg-primary text-primary-foreground font-bold hover:scale-105 transition-transform"
                  onClick={handlePlayClick}
                >
                  Play Now
                </Button>
              </div>
            </div>

            {/* Info */}
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-4">
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  {slot.provider}
                </span>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Calendar className="w-3.5 h-3.5" />
                  Posted: {new Date(slot.createdAt).toLocaleDateString()}
                </div>
                <StarRating rating={slot.rating} />
              </div>

              <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white">{slot.title}</h1>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                  <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">RTP</div>
                  <div className="text-xl font-bold text-white">{slot.rtp}</div>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                  <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">Volatility</div>
                  <div className="text-xl font-bold text-white">{slot.volatility}</div>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                  <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">Max Win</div>
                  <div className="text-xl font-bold text-gradient-gold">{slot.maxWin}</div>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                  <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">Rating</div>
                  <div className="text-xl font-bold text-white">{(slot.rating / 10).toFixed(1)}/10</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="flex-1 sm:flex-none bg-primary text-primary-foreground font-bold h-12 px-8"
                  onClick={handlePlayClick}
                >
                  Play for Real Money
                </Button>
                <Button 
                  variant="outline" 
                  className="border-white/10 hover:bg-white/5 h-12"
                  onClick={handlePlayClick}
                >
                  Play Demo
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          {/* Pros & Cons */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="bg-green-500/5 border border-green-500/10 rounded-2xl p-6">
              <h3 className="font-bold text-green-400 mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" /> The Good
              </h3>
              <ul className="space-y-3">
                {pros.map((pro, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500/50 mt-1.5 shrink-0" />
                    {pro}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-red-500/5 border border-red-500/10 rounded-2xl p-6">
              <h3 className="font-bold text-red-400 mb-4 flex items-center gap-2">
                <XCircle className="w-5 h-5" /> The Bad
              </h3>
              <ul className="space-y-3">
                {cons.map((con, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500/50 mt-1.5 shrink-0" />
                    {con}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Main Review Text */}
          <div className="prose prose-invert prose-lg max-w-none">
            <div dangerouslySetInnerHTML={{ __html: slot.content }} />
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          <div className="bg-card border border-white/5 rounded-2xl p-6 sticky top-24">
            <h3 className="font-display font-bold text-xl mb-6">Slot Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-white/5">
                <span className="text-muted-foreground flex items-center gap-2">
                  <Trophy className="w-4 h-4" /> Provider
                </span>
                <span className="font-semibold text-white">{slot.provider}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-white/5">
                <span className="text-muted-foreground flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" /> Reels
                </span>
                <span className="font-semibold text-white">5</span> {/* Placeholder */}
              </div>
              <div className="flex justify-between items-center py-3 border-b border-white/5">
                <span className="text-muted-foreground flex items-center gap-2">
                  <Zap className="w-4 h-4" /> Features
                </span>
                <span className="font-semibold text-white">Free Spins, Wilds</span>
              </div>
            </div>
            <Button className="w-full mt-8 bg-white/5 hover:bg-white/10 text-white" variant="outline">
              View All {slot.provider} Slots
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
