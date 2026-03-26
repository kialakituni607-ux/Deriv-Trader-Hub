import { Button } from "@/components/ui/button";
import { Activity, Bot, LineChart, Zap } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function Home() {
  const handleLogin = () => {
    window.location.href = "https://oauth.deriv.com/oauth2/authorize?app_id=36544&l=EN&brand=deriv";
  };

  const features = [
    {
      icon: Bot,
      title: "Automated Bots",
      description: "Access premium trading bots or upload your own XML strategies to automate your trading 24/7."
    },
    {
      icon: LineChart,
      title: "Real-time Analytics",
      description: "Get detailed insights into your trading performance with our advanced dashboard and tracking tools."
    },
    {
      icon: Activity,
      title: "Live Signals",
      description: "Receive AI-powered trading signals with confidence scores to help you make better entry decisions."
    },
    {
      icon: Zap,
      title: "Deriv Integrated",
      description: "Built directly on top of the Deriv API for seamless, lightning-fast execution and uncompromised security."
    }
  ];

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full py-20 lg:py-32 flex flex-col items-center justify-center text-center px-4 relative">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          Next-Gen Trading Platform
        </motion.div>
        
        <h1 className="text-5xl md:text-7xl font-display font-bold max-w-4xl tracking-tight leading-tight mb-6">
          Trade Smarter with <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary animate-gradient text-glow">BinaryTool</span>
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed">
          The ultimate companion for Deriv traders. Automate strategies, analyze markets, and track your performance all in one sleek, powerful dashboard.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Button 
            size="lg" 
            className="h-14 px-8 text-lg bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl box-glow"
            onClick={handleLogin}
          >
            Connect Deriv Account
          </Button>
          <Link href="/bots">
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-border/50 hover:bg-white/5 rounded-xl w-full sm:w-auto">
              Explore Free Bots
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="w-full max-w-7xl mx-auto px-4 py-20 border-t border-border/30">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-card/40 backdrop-blur-sm border border-white/5 p-6 rounded-2xl hover:bg-card/60 hover:border-primary/30 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
