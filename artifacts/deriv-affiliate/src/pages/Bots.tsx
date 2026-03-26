import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Upload, Play, Download, Settings, Box, Bot as BotIcon } from "lucide-react";
import { useListBots, useRunBot, useGetDashboardStats } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export default function Bots() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBot, setSelectedBot] = useState<string | null>(null);
  const [stake, setStake] = useState("10");
  const { toast } = useToast();
  
  const { data: botsData, isLoading } = useListBots();
  const { data: stats } = useGetDashboardStats();
  const runBotMutation = useRunBot();

  const handleRunBot = () => {
    if (!selectedBot) {
      toast({ title: "Select a bot first", variant: "destructive" });
      return;
    }
    
    runBotMutation.mutate({
      data: {
        botId: selectedBot,
        symbol: "R_100", // Default symbol for demo
        stake: parseFloat(stake)
      }
    }, {
      onSuccess: (res) => {
        toast({
          title: "Bot Started",
          description: res.message,
          className: "bg-success text-success-foreground border-success/20",
        });
      },
      onError: (err: any) => {
        toast({
          title: "Error starting bot",
          description: err.message || "Failed to start",
          variant: "destructive",
        });
      }
    });
  };

  const filteredBots = botsData?.bots?.filter(b => 
    b.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    b.description.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  return (
    <div className="container mx-auto p-4 md:p-6 lg:p-8 max-w-7xl h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">Bot Repository</h1>
          <p className="text-muted-foreground mt-1">Select, configure and run automated strategies</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search bots..." 
              className="pl-9 bg-black/20 border-white/10 focus-visible:ring-primary"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" className="border-white/10 bg-black/20 hover:bg-white/5">
                <Upload className="w-4 h-4 mr-2" />
                Upload
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-white/10 text-foreground">
              <DialogHeader>
                <DialogTitle>Upload Custom Bot</DialogTitle>
              </DialogHeader>
              <div className="py-8 flex flex-col items-center justify-center border-2 border-dashed border-white/10 rounded-xl bg-black/20 mt-4 hover:border-primary/50 hover:bg-primary/5 transition-colors cursor-pointer group">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Upload className="w-6 h-6 text-primary" />
                </div>
                <p className="font-medium mb-1">Click to upload XML file</p>
                <p className="text-sm text-muted-foreground text-center px-8">
                  Upload your custom Deriv bot XML strategy file here to run it on our optimized infrastructure.
                </p>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
        {/* Main Bot Grid */}
        <div className="flex-1 overflow-y-auto pr-2 pb-4">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {isLoading ? (
              [1, 2, 3, 4, 5, 6].map(i => <div key={i} className="h-48 rounded-xl bg-white/5 animate-pulse" />)
            ) : filteredBots.length > 0 ? (
              filteredBots.map((bot) => (
                <Card 
                  key={bot.id} 
                  className={`bg-card/40 backdrop-blur-sm border cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
                    selectedBot === bot.id 
                      ? "border-primary shadow-[0_0_15px_rgba(0,229,255,0.2)]" 
                      : "border-white/5 hover:border-white/20"
                  }`}
                  onClick={() => setSelectedBot(bot.id)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gray-800 to-black border border-white/10 flex items-center justify-center shadow-inner">
                        <BotIcon className={`w-5 h-5 ${bot.type === 'premium' ? 'text-accent' : 'text-primary'}`} />
                      </div>
                      <Badge variant="outline" className="bg-black/30 text-xs font-normal border-white/10">
                        {bot.type}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg mt-3">{bot.name}</CardTitle>
                    <CardDescription className="line-clamp-2 text-xs leading-relaxed">
                      {bot.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-white/5">
                      <span className="flex items-center"><Box className="w-3 h-3 mr-1" /> {bot.strategy}</span>
                      <span className={`px-2 py-0.5 rounded-full ${bot.isRunning ? 'bg-success/20 text-success' : 'bg-white/5'}`}>
                        {bot.isRunning ? 'Running' : 'Idle'}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="col-span-full py-20 flex flex-col items-center justify-center text-muted-foreground bg-black/10 rounded-2xl border border-white/5">
                <BotIcon className="w-16 h-16 mb-4 opacity-20" />
                <p className="text-lg font-medium">No bots found</p>
                <p className="text-sm">Try adjusting your search criteria</p>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Summary */}
        <div className="w-full lg:w-[320px] flex flex-col gap-4 flex-shrink-0">
          <Card className="bg-card/60 backdrop-blur-xl border-white/10 flex-1 overflow-hidden flex flex-col">
            <CardHeader className="border-b border-white/5 bg-black/20 pb-4">
              <CardTitle className="text-base font-medium flex items-center">
                <Settings className="w-4 h-4 mr-2 text-primary" /> Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 flex flex-col flex-1">
              <div className="space-y-4 mb-6">
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Stake Amount (USD)</label>
                  <Input 
                    type="number" 
                    value={stake} 
                    onChange={(e) => setStake(e.target.value)}
                    className="bg-black/30 border-white/10 font-mono text-lg"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Market Symbol</label>
                  <select className="w-full h-10 px-3 rounded-md bg-black/30 border border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                    <option value="R_100">Volatility 100 Index</option>
                    <option value="R_75">Volatility 75 Index</option>
                    <option value="R_50">Volatility 50 Index</option>
                  </select>
                </div>
              </div>

              <div className="mt-auto">
                <div className="bg-black/40 rounded-xl p-4 border border-white/5 mb-6">
                  <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Session Stats</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Total P/L</span>
                      <span className={`font-mono font-medium ${stats?.totalProfitLoss && stats.totalProfitLoss > 0 ? 'text-success' : 'text-foreground'}`}>
                        ${stats?.totalProfitLoss?.toFixed(2) || "0.00"}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Win Rate</span>
                      <span className="font-mono font-medium text-foreground">{stats?.winRate?.toFixed(1) || "0"}%</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-4">
                  <Button variant="outline" className="border-white/10 hover:bg-white/5 bg-black/20 text-xs">
                    <Download className="w-3 h-3 mr-2" /> Download
                  </Button>
                  <Button variant="outline" className="border-white/10 hover:bg-white/5 bg-black/20 text-xs">
                    View Detail
                  </Button>
                </div>
                
                <Button 
                  className="w-full h-12 text-base font-bold bg-primary hover:bg-primary/90 text-primary-foreground box-glow"
                  disabled={!selectedBot || runBotMutation.isPending}
                  onClick={handleRunBot}
                >
                  {runBotMutation.isPending ? (
                    <span className="flex items-center"><span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin mr-2"/> Starting...</span>
                  ) : (
                    <span className="flex items-center"><Play className="w-5 h-5 mr-2 fill-current" /> RUN SELECTED BOT</span>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
