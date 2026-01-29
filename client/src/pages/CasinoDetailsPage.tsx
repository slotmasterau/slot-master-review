import { useParams } from "wouter";
import { useCasino } from "@/hooks/use-casinos";
import { StarRating } from "@/components/StarRating";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, Shield, CreditCard, Headphones, Trophy } from "lucide-react";
import { Helmet } from "react-helmet-async";

export default function CasinoDetailsPage() {
  const { slug } = useParams();
  const { data: casino, isLoading } = useCasino(slug || "");

  if (isLoading) {
    return (
      <div className="min-h-screen pt-32 container mx-auto px-4">
        <div className="h-96 w-full bg-white/5 animate-pulse rounded-2xl"></div>
      </div>
    );
  }

  if (!casino) {
    return (
      <div className="min-h-screen pt-32 container mx-auto px-4 text-center">
        <h1 className="text-3xl font-bold mb-4">Casino Not Found</h1>
        <p className="text-muted-foreground">The casino you are looking for does not exist.</p>
      </div>
    );
  }

  const pros = (casino.pros as string[]) || [];
  const cons = (casino.cons as string[]) || [];

  return (
    <div className="min-h-screen pt-24 pb-24">
      <Helmet>
        <title>{casino.metaTitle || `${casino.title} Review - SlotMaster`}</title>
        <meta name="description" content={casino.metaDescription || ""} />
      </Helmet>

      {/* Header */}
      <div className="bg-card border-b border-white/5 pb-12 pt-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-8 items-center text-center md:text-left">
            <div className="w-48 h-48 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center shrink-0 overflow-hidden">
              {casino.imageUrl ? (
                <img 
                  src={casino.imageUrl} 
                  alt={casino.title} 
                  className="w-full h-full object-cover"
                />
              ) : (
                <Trophy className="w-20 h-20 text-primary/50" />
              )}
            </div>

            <div className="flex-1">
              <div className="mb-4">
                <StarRating rating={casino.rating} size="lg" />
              </div>
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white">{casino.title}</h1>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <a href={casino.affiliateLink || "#"} target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-primary text-primary-foreground font-bold h-12 px-8">
                    Visit Casino
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          {/* Pros & Cons */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="bg-green-500/5 border border-green-500/10 rounded-2xl p-6">
              <h3 className="font-bold text-green-400 mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" /> Pros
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
                <XCircle className="w-5 h-5" /> Cons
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

          <div className="prose prose-invert prose-lg max-w-none">
            <div dangerouslySetInnerHTML={{ __html: casino.content }} />
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-card border border-white/5 rounded-2xl p-6">
            <h3 className="font-display font-bold text-xl mb-6">Casino Info</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-white/5">
                <span className="text-muted-foreground flex items-center gap-2">
                  <Shield className="w-4 h-4" /> License
                </span>
                <span className="font-semibold text-white">{casino.license || "Licensed"}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-white/5">
                <span className="text-muted-foreground flex items-center gap-2">
                  <CreditCard className="w-4 h-4" /> Payments
                </span>
                <span className="font-semibold text-white text-right">{casino.paymentMethods || "Visa, MasterCard"}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-white/5">
                <span className="text-muted-foreground flex items-center gap-2">
                  <Headphones className="w-4 h-4" /> Support
                </span>
                <span className="font-semibold text-white">24/7 Live Chat</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
