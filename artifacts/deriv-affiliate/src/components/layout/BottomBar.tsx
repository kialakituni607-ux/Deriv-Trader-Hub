import { Play, Settings2, Globe, Maximize, Clock, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { format } from "date-fns";

export function BottomBar() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed bottom-0 left-0 w-full h-14 glass-panel border-t border-border/50 z-50 flex items-center justify-between px-4">
      <div className="flex items-center gap-4">
        <Button 
          size="sm" 
          className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white font-bold h-9 px-6 rounded-full shadow-[0_0_15px_rgba(0,229,255,0.4)] hover:shadow-[0_0_20px_rgba(0,229,255,0.6)] transition-all duration-300"
        >
          <Play className="w-4 h-4 mr-2 fill-current" />
          RUN BOT
        </Button>
        <div className="hidden md:flex items-center gap-2 text-xs font-medium text-muted-foreground border border-white/5 bg-black/20 px-3 py-1.5 rounded-full">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          Bot is not running
        </div>
      </div>

      <div className="hidden lg:flex items-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} BinaryTool. All rights reserved.
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-1.5 text-xs font-mono text-muted-foreground mr-4">
          <Clock className="w-3.5 h-3.5" />
          {format(time, "HH:mm:ss 'GMT'XXX")}
        </div>
        
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="w-8 h-8 text-muted-foreground hover:text-foreground">
            <ShieldCheck className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="w-8 h-8 text-muted-foreground hover:text-foreground">
            <Globe className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="w-8 h-8 text-muted-foreground hover:text-foreground">
            <Settings2 className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="w-8 h-8 text-muted-foreground hover:text-foreground">
            <Maximize className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
