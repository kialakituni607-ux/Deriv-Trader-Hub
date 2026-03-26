import { useGetTradingSignals } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Target, Clock, ArrowUpCircle, ArrowDownCircle, AlertCircle } from "lucide-react";
import { format } from "date-fns";

export default function Analysis() {
  const { data: signalsData, isLoading } = useGetTradingSignals();
  
  // Create an empty state illustration
  const renderEmptyState = () => (
    <div className="w-full h-[60vh] flex flex-col items-center justify-center">
      <div className="relative w-64 h-64 mb-8 flex items-center justify-center">
        {/* Decorative radar effect rings */}
        <div className="absolute inset-0 rounded-full border border-primary/20 animate-[ping_3s_ease-in-out_infinite]" />
        <div className="absolute inset-4 rounded-full border border-primary/10 animate-[ping_3s_ease-in-out_infinite_0.5s]" />
        <div className="absolute inset-8 rounded-full border border-primary/5" />
        <img 
          src={`${import.meta.env.BASE_URL}images/empty-signals.png`} 
          alt="Searching for signals" 
          className="w-32 h-32 object-contain relative z-10 opacity-70"
        />
      </div>
      <h3 className="text-2xl font-display font-medium text-white mb-2">Scanning Markets</h3>
      <p className="text-muted-foreground text-center max-w-md">
        Our AI algorithms are currently analyzing market data. No high-probability setups detected at this exact moment. Check back shortly.
      </p>
    </div>
  );

  return (
    <div className="container mx-auto p-4 md:p-6 lg:p-8 max-w-7xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight flex items-center">
            Trading Signals <Badge variant="outline" className="ml-3 bg-primary/10 text-primary border-primary/20 animate-pulse">LIVE</Badge>
          </h1>
          <p className="text-muted-foreground mt-1">AI-generated trade setups with confidence scoring</p>
        </div>
        <div className="text-sm text-muted-foreground flex items-center">
          <Clock className="w-4 h-4 mr-1.5" />
          Last updated: {signalsData?.lastUpdated ? format(new Date(signalsData.lastUpdated), "HH:mm:ss") : 'Just now'}
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <Card key={i} className="h-48 bg-white/5 border-white/5 animate-pulse" />
          ))}
        </div>
      ) : signalsData?.signals && signalsData.signals.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {signalsData.signals.map((signal) => {
            const isCall = signal.direction === 'CALL';
            return (
              <Card key={signal.id} className="bg-card/40 backdrop-blur-sm border-white/10 hover:border-white/20 transition-colors overflow-hidden group">
                <div className={`h-1 w-full ${isCall ? 'bg-success' : 'bg-destructive'}`} />
                <CardContent className="p-5">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold font-mono">{signal.symbol}</h3>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">{signal.market}</p>
                    </div>
                    <div className={`flex flex-col items-end ${isCall ? 'text-success' : 'text-destructive'}`}>
                      <div className="flex items-center font-bold text-lg">
                        {isCall ? <ArrowUpCircle className="w-5 h-5 mr-1" /> : <ArrowDownCircle className="w-5 h-5 mr-1" />}
                        {signal.direction}
                      </div>
                      <span className="text-xs opacity-80">{signal.duration}</span>
                    </div>
                  </div>
                  
                  <div className="bg-black/30 rounded-lg p-3 border border-white/5 mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs text-muted-foreground flex items-center"><Target className="w-3 h-3 mr-1"/> Confidence</span>
                      <span className="text-sm font-mono font-medium">{signal.confidence}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${isCall ? 'bg-success' : 'bg-destructive'} shadow-[0_0_10px_currentColor]`} 
                        style={{ width: `${signal.confidence}%` }} 
                      />
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-xs">
                    <span className="text-muted-foreground flex items-center">
                      <AlertCircle className="w-3 h-3 mr-1" /> 
                      Strength: <span className="text-foreground ml-1 capitalize">{signal.strength}</span>
                    </span>
                    <span className="text-muted-foreground font-mono">
                      {format(new Date(signal.timestamp), "HH:mm")}
                    </span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        renderEmptyState()
      )}
    </div>
  );
}
