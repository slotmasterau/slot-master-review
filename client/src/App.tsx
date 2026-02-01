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
import SlotsPage from "@/pages/SlotsPage";
import SlotDetailsPage from "@/pages/SlotDetailsPage";
import CasinosPage from "@/pages/CasinosPage";
import CasinoDetailsPage from "@/pages/CasinoDetailsPage";
import BlogPage from "@/pages/BlogPage";
import PostPage from "@/pages/PostPage";
import ResponsibleGamblingPage from "@/pages/ResponsibleGamblingPage";
import PrivacyPolicyPage from "@/pages/PrivacyPolicyPage";
import TermsOfServicePage from "@/pages/TermsOfServicePage";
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
          <Route path="/slots" component={SlotsPage} />
          <Route path="/slots/:slug" component={SlotDetailsPage} />
          <Route path="/casinos" component={CasinosPage} />
          <Route path="/casinos/:slug" component={CasinoDetailsPage} />
          <Route path="/blog" component={BlogPage} />
          <Route path="/blog/:slug" component={PostPage} />
          <Route path="/responsible-gambling" component={ResponsibleGamblingPage} />
          <Route path="/privacy-policy" component={PrivacyPolicyPage} />
          <Route path="/terms-of-service" component={TermsOfServicePage} />
          
          {/* Admin Routes */}
          <Route path="/auth" component={AuthPage} />
          <Route path="/admin" component={AdminDashboard} />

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
