import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { useAuth, useLogout } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { 
  Menu, 
  X, 
  Gamepad, 
  Dices, 
  Newspaper, 
  ShieldCheck, 
  LogOut,
  LayoutDashboard
} from "lucide-react";
import { useState } from "react";

export function Navigation() {
  const [location] = useLocation();
  const { data: user } = useAuth();
  const { mutate: logout } = useLogout();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: "/slots", label: "Slots Review", icon: Gamepad },
    { href: "/casinos", label: "Top Casinos", icon: Dices },
    { href: "/blog", label: "Strategy Guide", icon: Newspaper },
    { href: "/responsible-gambling", label: "Play Safe", icon: ShieldCheck },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative">
            <img src="/logo.png" alt="Slot Master AU" className="w-14 h-14 object-contain group-hover:scale-110 transition-transform drop-shadow-[0_0_8px_rgba(255,215,0,0.3)]" />
            <div className="absolute -bottom-0.5 -right-0.5 bg-primary text-primary-foreground text-[9px] font-bold px-1.5 py-0.5 rounded-sm border border-background shadow-sm">CERTIFIED</div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-display font-bold tracking-tight text-white group-hover:text-primary transition-colors leading-none">
              Slot Master <span className="text-primary">AU</span>
            </span>
            <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest mt-1">Verified Reviews</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {links.map((link) => {
            const isActive = location.startsWith(link.href);
            const Icon = link.icon;
            
            return (
              <Link key={link.href} href={link.href} className={`
                relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                flex items-center gap-2
                ${isActive ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:text-foreground hover:bg-white/5'}
              `}>
                <Icon className="w-4 h-4" />
                {link.label}
                {isActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute inset-0 border-b-2 border-primary rounded-lg pointer-events-none"
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Auth / Mobile Toggle */}
        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-2">
              {user.isAdmin && (
                <Link href="/admin" className="hidden md:flex">
                  <Button variant="ghost" size="sm" className="gap-2">
                    <LayoutDashboard className="w-4 h-4" />
                    Admin
                  </Button>
                </Link>
              )}
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => logout()} 
                className="text-muted-foreground hover:text-destructive"
              >
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          ) : (
            <Link href="/auth">
              <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold hidden md:flex">
                Admin Login
              </Button>
            </Link>
          )}

          <button 
            className="md:hidden p-2 text-foreground" 
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden border-t border-white/5 bg-background"
        >
          <div className="container px-4 py-4 flex flex-col gap-2">
            {links.map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                className="px-4 py-3 rounded-lg hover:bg-white/5 text-muted-foreground hover:text-foreground flex items-center gap-3"
                onClick={() => setIsOpen(false)}
              >
                <link.icon className="w-5 h-5" />
                {link.label}
              </Link>
            ))}
            {user && (
              <Link href="/admin" className="px-4 py-3 rounded-lg hover:bg-white/5 text-primary flex items-center gap-3">
                <LayoutDashboard className="w-5 h-5" />
                Admin Dashboard
              </Link>
            )}
          </div>
        </motion.div>
      )}
    </nav>
  );
}
