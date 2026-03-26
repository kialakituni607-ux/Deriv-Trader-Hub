import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronDown, Search, Download, FileText, Package, ChevronRight } from "lucide-react";
import { useListBots, useGetTradingSignals, useGetDashboardStats } from "@workspace/api-client-react";

export default function Bots() {
  const [searchTerm, setSearchTerm] = useState("");
  const { data: botsData } = useListBots();
  const { data: signalsData } = useGetTradingSignals();
  const { data: stats } = useGetDashboardStats();

  const botCategories = [
    { id: '1', name: 'Load Bot', icon: 'M', color: 'bg-emerald-800' },
    { id: '2', name: 'Speed Bot', icon: '🤖', color: 'bg-orange-100 text-orange-500' },
    { id: '3', name: 'Premium Bots', icon: '🤖', color: 'bg-amber-100 text-amber-500' },
    { id: '4', name: 'Free Bots', icon: '🤖', color: 'bg-blue-100 text-blue-500' },
  ];

  return (
    <div className="flex h-full max-h-[calc(100vh-8rem)] w-full overflow-hidden">
      
      {/* Left Main Area (70%) */}
      <div className="flex-1 flex flex-col min-w-0 p-6 overflow-y-auto">
        
        {/* Search Row */}
        <div className="flex w-full max-w-2xl bg-white rounded-md shadow-sm border border-gray-200 mb-8">
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-50 border-r border-gray-200 text-sm font-medium text-gray-700 rounded-l-md hover:bg-gray-100">
            All <ChevronDown className="w-4 h-4 text-gray-500" />
          </button>
          <input 
            type="text" 
            placeholder="Search for a bot..." 
            className="flex-1 px-4 py-2 focus:outline-none text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="bg-[#1b2160] hover:bg-[#1b2160]/90 text-white px-5 py-2 rounded-r-md transition-colors">
            <Search className="w-4 h-4" />
          </button>
        </div>

        {/* Bot Cards Row */}
        <div className="flex gap-4 mb-10 overflow-x-auto pb-4 no-scrollbar">
          {botCategories.map((cat, i) => (
            <div key={i} className="flex flex-col items-center gap-3 min-w-[120px] cursor-pointer group">
              <div className={`w-24 h-24 rounded-2xl bg-white shadow-sm border border-gray-100 flex items-center justify-center text-4xl group-hover:shadow-md transition-all group-hover:-translate-y-1 ${cat.color.includes('bg-emerald') ? 'bg-teal-900 text-white font-bold' : ''}`}>
                {cat.color.includes('bg-emerald') ? 'M' : cat.icon}
              </div>
              <span className="text-sm font-semibold text-gray-800 text-center w-full truncate">
                {cat.name}
              </span>
            </div>
          ))}
        </div>

        {/* Divider + Signals Heading */}
        <div className="relative flex items-center justify-center mb-8 mt-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative bg-[#eef0f6] px-6">
            <h2 className="text-2xl font-bold text-[#00b3b0] uppercase tracking-wide">
              SIGNALS
            </h2>
          </div>
        </div>

        {/* Signals Empty State Card */}
        <Card className="bg-white border-gray-200 shadow-sm overflow-hidden flex flex-col items-center justify-center relative min-h-[300px]">
          <button className="absolute right-4 top-4 w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-700 bg-gray-50 rounded border border-gray-200">
            <ChevronRight className="w-5 h-5" />
          </button>
          
          <CardContent className="flex flex-col items-center justify-center p-10 text-center">
            <div className="w-40 h-32 mb-6 relative flex items-end justify-center gap-2">
              {/* Simple CSS illustration for the chart empty state */}
              <div className="w-6 h-12 bg-pink-200 rounded-t-sm"></div>
              <div className="w-6 h-20 bg-blue-200 rounded-t-sm"></div>
              <div className="w-6 h-16 bg-coral-300 rounded-t-sm" style={{ backgroundColor: '#ff8a8a' }}></div>
              <div className="w-6 h-24 bg-blue-400 rounded-t-sm"></div>
              <div className="w-6 h-10 bg-indigo-200 rounded-t-sm"></div>
            </div>
            
            <h3 className="text-xl font-bold text-gray-900 mb-2">No Active Signals</h3>
            <p className="text-gray-500 max-w-md text-sm leading-relaxed">
              Currently no markets meet the signal criteria. The system is continuously monitoring for new opportunities.
            </p>
          </CardContent>
        </Card>

      </div>

      {/* Right Sidebar (30%) */}
      <div className="w-[380px] bg-white border-l border-gray-200 flex flex-col h-full shadow-sm z-10 flex-shrink-0">
        
        {/* Tabs */}
        <Tabs defaultValue="transactions" className="w-full flex flex-col h-full">
          <TabsList className="w-full bg-white border-b border-gray-200 rounded-none h-14 p-0 justify-start">
            <TabsTrigger 
              value="summary" 
              className="flex-1 rounded-none data-[state=active]:bg-white data-[state=active]:text-[#6366f1] data-[state=active]:border-b-2 data-[state=active]:border-[#6366f1] font-medium text-gray-500 h-full"
            >
              Summary
            </TabsTrigger>
            <TabsTrigger 
              value="transactions" 
              className="flex-1 rounded-none data-[state=active]:bg-white data-[state=active]:text-[#6366f1] data-[state=active]:border-b-2 data-[state=active]:border-[#6366f1] font-medium text-gray-500 h-full"
            >
              Transactions
            </TabsTrigger>
            <TabsTrigger 
              value="journal" 
              className="flex-1 rounded-none data-[state=active]:bg-white data-[state=active]:text-[#6366f1] data-[state=active]:border-b-2 data-[state=active]:border-[#6366f1] font-medium text-gray-500 h-full"
            >
              Journal
            </TabsTrigger>
          </TabsList>

          <TabsContent value="transactions" className="flex-1 flex flex-col m-0 data-[state=active]:flex outline-none">
            
            {/* Buttons Row */}
            <div className="flex gap-3 p-4 border-b border-gray-100">
              <Button variant="outline" className="flex-1 border-[#6366f1] text-[#6366f1] hover:bg-[#6366f1]/5 h-9 font-medium">
                <Download className="w-4 h-4 mr-2" /> Download
              </Button>
              <Button variant="outline" className="flex-1 border-[#6366f1] text-[#6366f1] hover:bg-[#6366f1]/5 h-9 font-medium">
                <FileText className="w-4 h-4 mr-2" /> View Detail
              </Button>
            </div>

            {/* Table Header */}
            <div className="grid grid-cols-3 text-xs font-semibold text-gray-500 uppercase px-4 py-3 bg-gray-50 border-b border-gray-100">
              <div>Type</div>
              <div className="text-center">Entry/Exit spot</div>
              <div className="text-right">Buy price and P/L</div>
            </div>

            {/* Empty State */}
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-gray-50/50">
              <Package className="w-16 h-16 text-gray-300 mb-4 stroke-[1.5]" />
              <h4 className="font-bold text-gray-900 mb-2">There are no transactions to display</h4>
              <p className="text-sm text-gray-500 mb-2">Here are the possible reasons:</p>
              <ul className="text-sm text-gray-500 space-y-1 mb-4 text-left list-disc pl-5">
                <li>The bot is not running</li>
                <li>The stats are cleared</li>
              </ul>
              <a href="#" className="text-sm text-[#6366f1] font-medium hover:underline">
                What's this?
              </a>
            </div>

          </TabsContent>
        </Tabs>

        {/* Bottom Stats Section */}
        <div className="mt-auto border-t border-gray-200 p-4 bg-white">
          <div className="grid grid-cols-3 gap-y-4 gap-x-2 text-xs mb-4">
            <div className="flex flex-col">
              <span className="text-gray-500 font-medium">Total stake</span>
              <span className="font-bold text-gray-900 text-sm mt-0.5">0.00 AUD</span>
            </div>
            <div className="flex flex-col text-center">
              <span className="text-gray-500 font-medium">Total payout</span>
              <span className="font-bold text-gray-900 text-sm mt-0.5">0.00 AUD</span>
            </div>
            <div className="flex flex-col text-right">
              <span className="text-gray-500 font-medium">No. of runs</span>
              <span className="font-bold text-gray-900 text-sm mt-0.5">0</span>
            </div>
            <div className="flex flex-col">
              <span className="text-gray-500 font-medium">Contracts lost</span>
              <span className="font-bold text-gray-900 text-sm mt-0.5">0</span>
            </div>
            <div className="flex flex-col text-center">
              <span className="text-gray-500 font-medium">Contracts won</span>
              <span className="font-bold text-gray-900 text-sm mt-0.5">0</span>
            </div>
            <div className="flex flex-col text-right">
              <span className="text-gray-500 font-medium">Total profit/loss</span>
              <span className="font-bold text-emerald-600 text-sm mt-0.5">0.00 AUD</span>
            </div>
          </div>
          
          <Button className="w-full bg-[#6366f1] hover:bg-[#4f46e5] text-white font-semibold h-12 text-base">
            Reset
          </Button>
        </div>

      </div>

    </div>
  );
}