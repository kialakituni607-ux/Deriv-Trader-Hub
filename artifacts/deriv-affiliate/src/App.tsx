import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { AppLayout } from "@/components/layout/AppLayout";
import Home from "@/pages/Home";
import Dashboard from "@/pages/Dashboard";
import Bots from "@/pages/Bots";
import Trading from "@/pages/Trading";
import Charts from "@/pages/Charts";
import Analysis from "@/pages/Analysis";
import Affiliates from "@/pages/Affiliates";
import BotBuilder from "@/pages/BotBuilder";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false,
    },
  },
});

function Router() {
  return (
    <AppLayout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/dashboard" component={Dashboard} />
        <Route path="/bots" component={Bots} />
        <Route path="/trading" component={Trading} />
        <Route path="/charts" component={Charts} />
        <Route path="/analysis" component={Analysis} />
        <Route path="/affiliates" component={Affiliates} />
        <Route path="/bot-builder" component={BotBuilder} />
        <Route component={NotFound} />
      </Switch>
    </AppLayout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
