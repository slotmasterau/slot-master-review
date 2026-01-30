import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { useAuth, useLogout } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { 
  Menu, 
  X, 
  Gamepad2, 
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
    { href: "/slots", label: "Slots Review", icon: Gamepad2 },
    { href: "/casinos", label: "Top Casinos", icon: Dices },
    { href: "/blog", label: "Strategy Guide", icon: Newspaper },
    { href: "/responsible-gambling", label: "Play Safe", icon: ShieldCheck },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-primary to-yellow-600 flex items-center justify-center text-background font-bold text-xl font-display group-hover:scale-105 transition-transform">
            <Gamepad2 className="w-5 h-5" />
          </div>
          <span className="text-xl font-display font-bold tracking-tight text-white group-hover:text-primary transition-colors">
            Slot Master <span className="text-primary">AU</span>
          </span>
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
