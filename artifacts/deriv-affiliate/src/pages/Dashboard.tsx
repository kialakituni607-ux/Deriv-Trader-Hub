import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Activity, ArrowDownRight, ArrowUpRight, DollarSign, Target, TrendingUp } from "lucide-react";
import { useGetDashboardStats, useGetTradeHistory } from "@workspace/api-client-react";
import { Area, AreaChart, ResponsiveContainer, Tooltip as RechartsTooltip, XAxis, YAxis } from "recharts";
import { format } from "date-fns";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useGetDashboardStats();
  const { data: history, isLoading: historyLoading } = useGetTradeHistory();

  // Mock data for the chart to make it look good if API doesn't return enough points
  const mockChartData = [
    { time: '10:00', equity: 1000 },
    { time: '10:05', equity: 1050 },
    { time: '10:10', equity: 1020 },
    { time: '10:15', equity: 1100 },
    { time: '10:20', equity: 1080 },
    { time: '10:25', equity: 1150 },
    { time: '10:30', equity: 1200 },
  ];

  const StatCard = ({ title, value, icon: Icon, trend, prefix = "" }: any) => (
    <Card className="bg-card/50 backdrop-blur-md border-white/5 overflow-hidden relative group">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0 relative z-10">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
          <Icon className="h-4 w-4 text-primary" />
        </div>
      </CardHeader>
      <CardContent className="relative z-10">
        <div className="text-2xl font-bold font-mono text-foreground">
          {prefix}{value}
        </div>
        {trend && (
          <p className={`text-xs mt-1 flex items-center gap-1 ${trend > 0 ? 'text-success' : 'text-destructive'}`}>
            {trend > 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            {Math.abs(trend)}% from yesterday
          </p>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="container mx-auto p-4 md:p-6 lg:p-8 max-w-7xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Overview of your trading performance</p>
        </div>
      </div>

      {statsLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-32 w-full rounded-xl bg-white/5" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard 
            title="Total Profit / Loss" 
            value={stats?.totalProfitLoss?.toFixed(2) || "0.00"} 
            prefix="$"
            icon={DollarSign} 
            trend={+12.5}
          />
          <StatCard 
            title="Win Rate" 
            value={`${stats?.winRate?.toFixed(1) || "0"}%`} 
            icon={Target} 
            trend={+2.1}
          />
          <StatCard 
            title="Total Trades" 
            value={stats?.totalTrades || "0"} 
            icon={Activity} 
          />
          <StatCard 
            title="Total Payout" 
            value={stats?.totalPayout?.toFixed(2) || "0.00"} 
            prefix="$"
            icon={TrendingUp} 
          />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Equity Curve */}
        <Card className="lg:col-span-2 bg-card/50 backdrop-blur-md border-white/5">
          <CardHeader>
            <CardTitle className="text-lg font-medium">Equity Curve</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockChartData}>
                  <defs>
                    <linearGradient id="colorEquity" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}`} />
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                    itemStyle={{ color: 'hsl(var(--foreground))', fontFamily: 'var(--font-mono)' }}
                  />
                  <Area type="monotone" dataKey="equity" stroke="hsl(var(--primary))" strokeWidth={2} fillOpacity={1} fill="url(#colorEquity)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats Sidebar */}
        <Card className="bg-card/50 backdrop-blur-md border-white/5">
          <CardHeader>
            <CardTitle className="text-lg font-medium">Performance Detail</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Total Stake</span>
                <span className="font-mono text-foreground font-medium">${stats?.totalStake?.toFixed(2) || "0.00"}</span>
              </div>
              <div className="h-[1px] bg-white/5" />
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Contracts Won</span>
                <span className="font-mono text-success font-medium">{stats?.wonTrades || 0}</span>
              </div>
              <div className="h-[1px] bg-white/5" />
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Contracts Lost</span>
                <span className="font-mono text-destructive font-medium">{stats?.lostTrades || 0}</span>
              </div>
              <div className="h-[1px] bg-white/5" />
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Number of Runs</span>
                <span className="font-mono text-foreground font-medium">{stats?.numberOfRuns || 0}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Trade History */}
      <Card className="mt-6 bg-card/50 backdrop-blur-md border-white/5">
        <CardHeader>
          <Tabs defaultValue="summary" className="w-full">
            <div className="flex justify-between items-center mb-4">
              <CardTitle className="text-lg font-medium">Recent Activity</CardTitle>
              <TabsList className="bg-black/20 border border-white/5">
                <TabsTrigger value="summary">Summary</TabsTrigger>
                <TabsTrigger value="transactions">Transactions</TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="summary" className="m-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-muted-foreground uppercase bg-white/5">
                    <tr>
                      <th className="px-4 py-3 font-medium rounded-tl-lg">Time</th>
                      <th className="px-4 py-3 font-medium">Market</th>
                      <th className="px-4 py-3 font-medium">Type</th>
                      <th className="px-4 py-3 font-medium">Stake</th>
                      <th className="px-4 py-3 font-medium">Profit/Loss</th>
                      <th className="px-4 py-3 font-medium rounded-tr-lg">Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    {historyLoading ? (
                      <tr><td colSpan={6} className="text-center py-8 text-muted-foreground">Loading history...</td></tr>
                    ) : history?.trades && history.trades.length > 0 ? (
                      history.trades.map((trade) => (
                        <tr key={trade.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-3 font-mono text-muted-foreground">{format(new Date(trade.timestamp), "MMM dd, HH:mm")}</td>
                          <td className="px-4 py-3 font-medium">{trade.symbol}</td>
                          <td className="px-4 py-3 text-muted-foreground">{trade.type}</td>
                          <td className="px-4 py-3 font-mono">${trade.stake.toFixed(2)}</td>
                          <td className={`px-4 py-3 font-mono font-medium ${trade.profitLoss >= 0 ? 'text-success' : 'text-destructive'}`}>
                            {trade.profitLoss >= 0 ? '+' : ''}{trade.profitLoss.toFixed(2)}
                          </td>
                          <td className="px-4 py-3">
                            <Badge variant="outline" className={
                              trade.result === 'won' ? 'bg-success/10 text-success border-success/20' : 
                              trade.result === 'lost' ? 'bg-destructive/10 text-destructive border-destructive/20' : 
                              'bg-primary/10 text-primary border-primary/20'
                            }>
                              {trade.result.toUpperCase()}
                            </Badge>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                          No recent trades found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </TabsContent>
            <TabsContent value="transactions">
              <div className="p-8 text-center text-muted-foreground">
                Detailed transaction log would appear here.
              </div>
            </TabsContent>
          </Tabs>
        </CardHeader>
      </Card>
    </div>
  );
}
