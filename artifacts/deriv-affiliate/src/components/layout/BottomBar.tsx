import { Play, Sun, Maximize, LayoutTemplate } from "lucide-react";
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
    <div className="fixed bottom-0 left-0 w-full h-14 bg-white border-t border-border z-50 flex items-center px-4 justify-between shadow-[0_-2px_10px_rgba(0,0,0,0.02)]">
      
      {/* Left section */}
      <div className="flex items-center gap-4">
        <Button 
          size="sm" 
          className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-90 text-white font-bold h-9 px-6 rounded-full shadow-sm"
        >
          <Play className="w-4 h-4 mr-2 fill-current" />
          Run
        </Button>
        <span className="text-xs font-medium text-gray-500">
          Bot is not running
        </span>
      </div>

      {/* Center section */}
      <div className="flex items-center gap-2 text-xs font-medium text-gray-700 absolute left-1/2 -translate-x-1/2">
        <span>© {new Date().getFullYear()} BinaryTool</span>
        <div className="w-2 h-2 rounded-full bg-emerald-500" />
      </div>

      {/* Right section */}
      <div className="flex items-center gap-4">
        <div className="text-xs font-mono text-gray-500 font-medium">
          {format(time, "yyyy-MM-dd HH:mm:ss 'GMT'")}
        </div>
        
        <div className="flex items-center gap-2 text-gray-500 border-l border-gray-200 pl-4">
          <button className="p-1.5 hover:bg-gray-100 rounded-md transition-colors text-gray-600">
            <Sun className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-1.5 p-1.5 hover:bg-gray-100 rounded-md transition-colors text-xs font-medium text-gray-600">
            <span>🇬🇧</span> EN
          </button>
          <button className="p-1.5 hover:bg-gray-100 rounded-md transition-colors text-gray-600">
            <LayoutTemplate className="w-4 h-4" />
          </button>
          <button className="p-1.5 hover:bg-gray-100 rounded-md transition-colors text-gray-600">
            <Maximize className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  );
}