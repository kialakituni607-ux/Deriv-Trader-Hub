import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, Wrench, TrendingUp, RefreshCw, Gift, Sparkles, LineChart, Zap, BarChart2, LayoutGrid, MessageCircle } from "lucide-react";
import { useGetSession, useLogout } from "@workspace/api-client-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function Navbar() {
  const [location] = useLocation();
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
    window.location.href = "https://oauth.deriv.com/oauth2/authorize?app_id=36544&l=EN&brand=deriv";
  };

  const navLinks = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/bot-builder", label: "Bot Builder", icon: Wrench },
    { href: "/trading", label: "Accumulators", icon: TrendingUp },
    { href: "/flipper", label: "Flipper", icon: RefreshCw },
    { href: "/bots", label: "Free Bots", icon: Gift },
    { href: "/ultimate-bot", label: "Ultimate 2026 Bot", icon: Sparkles },
    { href: "/analysis", label: "Analysistools", icon: LineChart },
    { href: "/speedbot", label: "Speedbot", icon: Zap },
    { href: "/charts", label: "Chart", icon: BarChart2 },
  ];

  return (
    <nav className="w-full flex flex-col z-50 sticky top-0">
      {/* Top Bar */}
      <div className="w-full bg-white h-16 shadow-sm flex items-center justify-between px-6 z-20">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex flex-col">
            <span className="font-bold text-xl text-black leading-none font-sans">
              Binarytool
            </span>
            <span className="text-[#ff444f] text-sm font-semibold leading-none lowercase tracking-wide mt-0.5">
              deriv
            </span>
          </div>
          <div className="w-8 h-8 rounded-full bg-[#1b2160] flex items-center justify-center text-white ml-2 cursor-pointer shadow-md hover:bg-opacity-90 transition-colors">
            <MessageCircle className="w-4 h-4 fill-current" />
          </div>
        </Link>

        <div className="flex items-center gap-3">
          {isLoading ? (
            <div className="w-24 h-9 bg-gray-100 rounded-md animate-pulse" />
          ) : session?.loggedIn ? (
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-end">
                <span className="text-sm font-medium text-foreground">{session.user?.fullname || session.user?.loginid}</span>
                <span className="text-xs font-mono text-primary">{session.user?.balance} {session.user?.currency}</span>
              </div>
              <div className="h-8 w-[1px] bg-border" />
              <Button variant="ghost" size="sm" onClick={handleLogout} className="text-muted-foreground hover:text-destructive">
                Log out
              </Button>
            </div>
          ) : (
            <>
              <Button variant="outline" className="border-border text-foreground hover:bg-gray-50 h-10 px-5 font-medium" onClick={handleLogin}>
                Log in
              </Button>
              <Button className="bg-[#1b2160] hover:bg-[#1b2160]/90 text-white font-medium h-10 px-5 shadow-sm" onClick={handleLogin}>
                API Token
              </Button>
              <Button className="bg-[#1b2160] hover:bg-[#1b2160]/90 text-white font-medium h-10 px-5 shadow-sm" onClick={handleLogin}>
                Sign up
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Secondary Nav Bar */}
      <div className="w-full bg-[#1d2461] h-12 flex items-center px-4 overflow-x-auto no-scrollbar justify-between">
        <div className="flex items-center gap-1 h-full">
          {navLinks.map((link) => {
            // For the sake of matching, if href doesn't perfectly align with route, we just highlight it if active
            // e.g. Free bots points to /bots
            const isActive = location === link.href || (location === '/' && link.href === '/dashboard');
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-2 px-4 h-full text-sm font-medium transition-colors whitespace-nowrap border-b-2",
                  isActive
                    ? "text-white border-[#00b3b0] bg-white/5"
                    : "text-white/70 border-transparent hover:text-white hover:bg-white/5"
                )}
              >
                <Icon className="w-4 h-4" />
                {link.label}
              </Link>
            );
          })}
        </div>
        
        <button className="h-full px-4 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/5 transition-colors border-b-2 border-transparent">
          <LayoutGrid className="w-5 h-5" />
        </button>
      </div>
    </nav>
  );
}