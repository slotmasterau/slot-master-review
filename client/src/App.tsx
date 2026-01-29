import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { HelmetProvider } from "react-helmet-async";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

// Pages
import HomePage from "@/pages/HomePage";
import SlotDetailsPage from "@/pages/SlotDetailsPage";
import AdminDashboard from "@/pages/AdminDashboard";
import AuthPage from "@/pages/AuthPage";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      <main className="flex-grow">
        <Switch>
          <Route path="/" component={HomePage} />
          <Route path="/slots/:slug" component={SlotDetailsPage} />
          
          {/* Admin Routes */}
          <Route path="/auth" component={AuthPage} />
          <Route path="/admin" component={AdminDashboard} />

          {/* Placeholders for routes to be implemented in full version */}
          <Route path="/slots">{(params) => <div className="pt-32 text-center">Slots Listing Page (Coming Soon)</div>}</Route>
          <Route path="/casinos">{(params) => <div className="pt-32 text-center">Casinos Listing Page (Coming Soon)</div>}</Route>
          <Route path="/casinos/:slug">{(params) => <div className="pt-32 text-center">Casino Details Page (Coming Soon)</div>}</Route>
          <Route path="/blog">{(params) => <div className="pt-32 text-center">Blog Listing Page (Coming Soon)</div>}</Route>
          <Route path="/blog/:slug">{(params) => <div className="pt-32 text-center">Article Page (Coming Soon)</div>}</Route>
          <Route path="/responsible-gambling">{(params) => <div className="pt-32 text-center">Responsible Gambling Page (Coming Soon)</div>}</Route>

          {/* Fallback */}
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <HelmetProvider>
        <TooltipProvider>
          <Router />
          <Toaster />
        </TooltipProvider>
      </HelmetProvider>
    </QueryClientProvider>
  );
}

export default App;
