import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { BottomBar } from "./BottomBar";
import { motion } from "framer-motion";

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#eef0f6] text-foreground flex flex-col font-sans relative">
      <Navbar />
      <main className="flex-1 pb-16 relative z-0">
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="h-full"
        >
          {children}
        </motion.div>
      </main>
      
      {/* Risk Disclaimer */}
      <div className="fixed bottom-[56px] left-6 z-50">
        <div className="bg-amber-400 text-amber-950 px-4 py-2 rounded-t-md font-bold text-sm shadow-md flex items-center gap-2 border border-amber-500 border-b-0">
          <span className="text-lg">⚠</span> Risk Disclaimer
        </div>
      </div>

      <BottomBar />
    </div>
  );
}