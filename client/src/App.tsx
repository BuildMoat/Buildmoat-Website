import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import Platform from "@/pages/Platform";
import Solutions from "@/pages/Solutions";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Resources from "@/pages/Resources";
import MoatFramework from "@/pages/MoatFramework";
import Privacy from "@/pages/Privacy";
import Terms from "@/pages/Terms";
import AIAdoptionSprint from "@/pages/AIAdoptionSprint";
import AIAdoptionOffice from "@/pages/AIAdoptionOffice";
import AgentProductionization from "@/pages/AgentProductionization";
import NewEconomicMoats from "@/pages/NewEconomicMoats";
import AccountabilityGap from "@/pages/AccountabilityGap";
import AISkillsMapper from "@/pages/AISkillsMapper";
import Assessment from "@/pages/Assessment";
import SMFDiagnostic from "@/pages/SMFDiagnostic";
import Integrations from "@/pages/Integrations";
import ResourceDetail from "@/pages/ResourceDetail";
import StarterKitPage from "@/pages/StarterKitPage";
import PurchaseSuccess from "@/pages/PurchaseSuccess";
import ProductPage from "@/pages/ProductPage";
import Login from "@/pages/Login";
import ForgotPassword from "@/pages/ForgotPassword";
import ResetPassword from "@/pages/ResetPassword";
import Admin from "@/pages/Admin";
import AdminInbox from "@/pages/AdminInbox";
import ProductAdmin from "@/pages/ProductAdmin";
import NotFound from "@/pages/not-found";
import { useEffect, useLayoutEffect } from "react";
import { initGA } from "./lib/analytics";
import { useAnalytics } from "./hooks/use-analytics";
import { preloadImages } from "./lib/imagePreload";
import { DemoModalProvider } from "@/contexts/DemoModalContext";
import BookDemoModal from "@/components/BookDemoModal";

import heroAbout from '@assets/pexels-divinetechygirl-1181264_1768697629858.jpg';
import heroServices from '@assets/pexels-tima-miroshnichenko-6914042_1768697629858.jpg';
import heroContact from '@assets/pexels-vlada-karpovich-8367814_1768697629859.jpg';
import heroResources from '@assets/pexels-pavel-danilyuk-7674852_1768731474746.jpg';

function Router() {
  const [location] = useLocation();

  useAnalytics();

  useLayoutEffect(() => {
    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    return () => {
      window.history.scrollRestoration = previousScrollRestoration;
    };
  }, []);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/platform" component={Platform} />
      <Route path="/Platform" component={Platform} />
      <Route path="/solutions" component={Solutions} />
      <Route path="/Solutions" component={Solutions} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/resources" component={Resources} />
      <Route path="/resources/success" component={PurchaseSuccess} />
      <Route path="/resources/ai-accountability-starter-kit/thank-you" component={PurchaseSuccess} />
      <Route path="/resources/ai-accountability-starter-kit" component={StarterKitPage} />
      <Route path="/resources/:id" component={ResourceDetail} />
      <Route path="/moat-framework" component={MoatFramework} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/terms" component={Terms} />
      <Route path="/ai-adoption-sprint" component={AIAdoptionSprint} />
      <Route path="/guides/ai-adoption-office" component={AIAdoptionOffice} />
      <Route path="/guides/agent-productionization" component={AgentProductionization} />
      <Route path="/guides/new-economic-moats" component={NewEconomicMoats} />
      <Route path="/guides/accountability-gap" component={AccountabilityGap} />
      <Route path="/ai-skills-mapper" component={AISkillsMapper} />
      <Route path="/assessment" component={Assessment} />
      <Route path="/self-assessment" component={Assessment} />
      <Route path="/smf-diagnostic" component={SMFDiagnostic} />
      <Route path="/integrations" component={Integrations} />
      <Route path="/resources/products/:id" component={ProductPage} />
      <Route path="/login" component={Login} />
      <Route path="/forgot-password" component={ForgotPassword} />
      <Route path="/reset-password" component={ResetPassword} />
      <Route path="/admin" component={Admin} />
      <Route path="/admin/inbox" component={AdminInbox} />
      <Route path="/admin/product" component={ProductAdmin} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  useEffect(() => {
    if (!import.meta.env.VITE_GA_MEASUREMENT_ID) {
      console.warn('Missing required Google Analytics key: VITE_GA_MEASUREMENT_ID');
    } else {
      initGA();
    }
  }, []);

  useEffect(() => {
    preloadImages([heroAbout, heroServices, heroContact, heroResources]);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <DemoModalProvider>
          <Toaster />
          <Router />
          <BookDemoModal />
        </DemoModalProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
