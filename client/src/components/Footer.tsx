import { Link } from "wouter";
import { ShieldCheck, AlertTriangle, Gamepad } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/40 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="relative">
                <img src="/logo.png" alt="Slot Master AU" className="w-14 h-14 object-contain drop-shadow-[0_0_8px_rgba(255,215,0,0.2)]" />
                <div className="absolute -bottom-0.5 -right-0.5 bg-primary text-primary-foreground text-[9px] font-bold px-1.5 py-0.5 rounded-sm border border-background shadow-sm">CERTIFIED</div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-display font-bold text-white leading-none">
                  Slot Master <span className="text-primary">AU</span>
                </span>
                <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest mt-1.5">Certified Review Authority</span>
              </div>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
              The premier destination for honest, in-depth casino reviews and slot analysis. 
              Our team of experts tests every game and platform rigorously to ensure fair play, 
              security, and the best possible gaming experience.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: "Slot Reviews", href: "/slots" },
                { label: "Top Casinos", href: "/casinos" },
                { label: "Strategy Guides", href: "/blog" },
                { label: "Admin Access", href: "/auth" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Legal & Support</h4>
            <ul className="space-y-2">
              {[
                { label: "Responsible Gambling", href: "/responsible-gambling" },
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Contact Us", href: "#" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 mt-8">
          <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-6 flex flex-col md:flex-row items-center gap-6">
            <div className="p-3 bg-red-500/20 rounded-full text-red-400">
              <AlertTriangle className="w-8 h-8" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h5 className="text-white font-bold mb-1 flex items-center justify-center md:justify-start gap-2">
                <ShieldCheck className="w-4 h-4 text-primary" />
                Play Responsibly
              </h5>
              <p className="text-sm text-muted-foreground">
                Gambling involves risk. Please gamble responsibly and only bet what you can afford to lose. 
                If you or someone you know has a gambling problem, please seek help. 18+ Only.
              </p>
            </div>
            <a 
              href="/responsible-gambling" 
              className="px-6 py-2 bg-white/5 hover:bg-white/10 rounded-full text-sm font-semibold text-white transition-colors whitespace-nowrap"
            >
              Get Help
            </a>
          </div>
          
            <div className="text-center mt-8 text-xs text-muted-foreground">
            © {new Date().getFullYear()} Slot Master AU. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
