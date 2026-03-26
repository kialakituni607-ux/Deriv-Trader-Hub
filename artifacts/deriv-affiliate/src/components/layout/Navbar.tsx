import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Activity, BarChart2, Bot, Cpu, Layers, LayoutDashboard, LineChart, LogOut, Menu, UserCircle, X } from "lucide-react";
import { useGetSession, useLogout } from "@workspace/api-client-react";
import { useState } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function Navbar() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { data: session, isLoading } = useGetSession();
  const logoutMutation = useLogout();

  const handleLogout = () => {
    logoutMutation.mutate(undefined, {
      onSuccess: () => {
        window.location.href = "/";
      }
    });
  };

  const handleLogin = () => {
    // Redirect to Deriv OAuth
    window.location.href = "https://oauth.deriv.com/oauth2/authorize?app_id=36544&l=EN&brand=deriv";
  };

  const navLinks = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/trading", label: "Trading", icon: Activity },
    { href: "/bots", label: "Free Bots", icon: Bot },
    { href: "/bot-builder", label: "Bot Builder", icon: Cpu },
    { href: "/analysis", label: "Analysis", icon: LineChart },
    { href: "/charts", label: "Charts", icon: BarChart2 },
    { href: "/affiliates", label: "Affiliates", icon: Layers },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full glass-panel border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center box-glow group-hover:scale-105 transition-transform duration-300">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg leading-tight text-white tracking-wide">
                BinaryTool
              </span>
              <span className="text-[10px] text-primary/80 font-mono leading-none tracking-widest uppercase">
                powered by deriv
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = location === link.href;
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                  )}
                >
                  <Icon className={cn("w-4 h-4", isActive && "text-primary")} />
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Auth Actions */}
          <div className="hidden md:flex items-center gap-3">
            {isLoading ? (
              <div className="w-24 h-9 bg-white/5 rounded-md animate-pulse" />
            ) : session?.loggedIn ? (
              <div className="flex items-center gap-4">
                <div className="flex flex-col items-end">
                  <span className="text-sm font-medium text-foreground">{session.user?.fullname || session.user?.loginid}</span>
                  <span className="text-xs font-mono text-primary">{session.user?.balance} {session.user?.currency}</span>
                </div>
                <div className="h-8 w-[1px] bg-border" />
                <Button variant="ghost" size="icon" onClick={handleLogout} className="text-muted-foreground hover:text-destructive">
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <>
                <Button variant="outline" className="border-border hover:bg-white/5" onClick={handleLogin}>
                  Log in
                </Button>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold box-glow" onClick={handleLogin}>
                  Sign up
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-muted-foreground hover:text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border/50 glass-panel absolute top-16 left-0 w-full animate-in slide-in-from-top-2">
          <div className="flex flex-col p-4 gap-2">
            {navLinks.map((link) => {
              const isActive = location === link.href;
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                  )}
                >
                  <Icon className={cn("w-5 h-5", isActive && "text-primary")} />
                  {link.label}
                </Link>
              );
            })}
            <div className="h-[1px] bg-border my-2" />
            {!session?.loggedIn ? (
              <div className="flex flex-col gap-2">
                <Button variant="outline" className="w-full justify-center" onClick={handleLogin}>
                  Log in
                </Button>
                <Button className="w-full justify-center bg-primary text-primary-foreground" onClick={handleLogin}>
                  Sign up
                </Button>
              </div>
            ) : (
              <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10" onClick={handleLogout}>
                <LogOut className="w-5 h-5 mr-3" />
                Log out
              </Button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
