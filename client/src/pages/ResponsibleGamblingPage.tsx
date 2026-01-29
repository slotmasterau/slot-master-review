import { Helmet } from "react-helmet-async";
import { ShieldCheck, Heart, Phone, ExternalLink, Scale, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ResponsibleGamblingPage() {
  return (
    <div className="min-h-screen pt-24 pb-24">
      <Helmet>
        <title>Responsible Gambling - Play Safe | SlotMaster</title>
        <meta name="description" content="Gambling should be fun and safe. Learn about responsible gambling tools and where to get help." />
      </Helmet>

      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-primary/5 border border-primary/10 rounded-3xl p-8 md:p-12 mb-12 text-center">
          <ShieldCheck className="w-16 h-16 text-primary mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Play Safe & Responsibly</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            At SlotMaster, we believe gambling should always be about entertainment. 
            When the fun stops, it's time to stop. We're committed to helping our users stay in control.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-card border border-white/5 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Scale className="w-6 h-6 text-primary" /> Warning Signs
            </h2>
            <ul className="space-y-4 text-muted-foreground">
              <li className="flex gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                Gambling with money you need for bills or food
              </li>
              <li className="flex gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                Neglecting work or family to gamble
              </li>
              <li className="flex gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                Chasing losses to try and win back money
              </li>
              <li className="flex gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                Borrowing money or selling items to gamble
              </li>
            </ul>
          </div>

          <div className="bg-card border border-white/5 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <HelpCircle className="w-6 h-6 text-primary" /> Stay in Control
            </h2>
            <ul className="space-y-4 text-muted-foreground">
              <li className="flex gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                Set a strict budget before you start
              </li>
              <li className="flex gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                Limit the time you spend gambling
              </li>
              <li className="flex gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                Take frequent breaks
              </li>
              <li className="flex gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                Never gamble while stressed or under influence
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-black/40 border border-white/5 rounded-2xl p-8 md:p-12">
          <h2 className="text-3xl font-display font-bold text-white mb-8 text-center">Australian Support Resources</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="bg-white/5 p-6 rounded-xl border border-white/5 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Gambling Help Online</h3>
                <p className="text-sm text-muted-foreground mb-6">24/7 free and confidential support for anyone affected by gambling.</p>
              </div>
              <a href="https://www.gamblinghelponline.org.au/" target="_blank" rel="noopener noreferrer">
                <Button className="w-full gap-2" variant="outline">
                  Visit Website <ExternalLink className="w-4 h-4" />
                </Button>
              </a>
            </div>

            <div className="bg-white/5 p-6 rounded-xl border border-white/5 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Gamblers Anonymous</h3>
                <p className="text-sm text-muted-foreground mb-6">A fellowship of people who share their experience to recover from gambling.</p>
              </div>
              <a href="https://gaaustralia.org.au/" target="_blank" rel="noopener noreferrer">
                <Button className="w-full gap-2" variant="outline">
                  Visit Website <ExternalLink className="w-4 h-4" />
                </Button>
              </a>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-white/5 text-center">
            <p className="text-lg font-semibold text-white mb-4 flex items-center justify-center gap-2">
              <Phone className="w-5 h-5 text-primary" /> National Helpline: 1800 858 858
            </p>
            <p className="text-muted-foreground text-sm">Free, confidential, 24/7 Australian support.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
