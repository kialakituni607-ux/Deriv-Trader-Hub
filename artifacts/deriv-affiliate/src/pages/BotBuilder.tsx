import { Card, CardContent } from "@/components/ui/card";
import { Cpu, Construction } from "lucide-react";

export default function BotBuilder() {
  return (
    <div className="container mx-auto p-4 md:p-6 lg:p-8 max-w-7xl h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-primary/20 rounded-full blur-[60px] animate-pulse" />
          <div className="w-24 h-24 rounded-2xl bg-card border border-primary/30 flex items-center justify-center relative z-10 box-glow">
            <Cpu className="w-12 h-12 text-primary" />
          </div>
        </div>
        
        <h1 className="text-4xl font-display font-bold text-white tracking-tight mb-4">
          Visual Bot Builder
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mb-8 leading-relaxed">
          Create complex trading strategies using our drag-and-drop node interface. No coding required.
        </p>
        
        <Card className="bg-card/40 backdrop-blur-sm border-dashed border-2 border-white/10 max-w-md w-full">
          <CardContent className="p-8 flex flex-col items-center">
            <Construction className="w-10 h-10 text-accent mb-4" />
            <h3 className="text-lg font-medium text-white mb-2">Under Construction</h3>
            <p className="text-sm text-muted-foreground">
              Our engineering team is currently building this feature. It will be available in the next major platform update.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
