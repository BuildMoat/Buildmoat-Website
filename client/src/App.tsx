import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import BlueprintSession from "@/pages/BlueprintSession";
import FoundationBuild from "@/pages/FoundationBuild";
import TransformationProgram from "@/pages/TransformationProgram";
import ProductTransformation from "@/pages/ProductTransformation";
import StrategicAdvisory from "@/pages/StrategicAdvisory";
import CommunityAudit from "@/pages/CommunityAudit";
import Contact from "@/pages/Contact";
import Resources from "@/pages/Resources";
import FAQ from "@/pages/FAQ";
import Assessment from "@/pages/Assessment";
import ProductAssessment from "@/pages/ProductAssessment";
import MoatFramework from "@/pages/MoatFramework";
import Admin from "@/pages/Admin";
import ProductAdmin from "@/pages/ProductAdmin";
import Login from "@/pages/Login";
import ForgotPassword from "@/pages/ForgotPassword";
import ResetPassword from "@/pages/ResetPassword";
import Privacy from "@/pages/Privacy";
import Terms from "@/pages/Terms";
import WorkshopWaitlist from "@/pages/WorkshopWaitlist";
import PilotWaitlist from "@/pages/PilotWaitlist";
import AIAdoptionOffice from "@/pages/AIAdoptionOffice";
import AgentProductionization from "@/pages/AgentProductionization";
import NewEconomicMoats from "@/pages/NewEconomicMoats";
import AccountabilityGap from "@/pages/AccountabilityGap";
import AIAdoptionSprint from "@/pages/AIAdoptionSprint";
import AIConsumptionCalculator from "@/pages/AIConsumptionCalculator";
import AISkillsMapper from "@/pages/AISkillsMapper";
import AIComplianceCopilot from "@/pages/AIComplianceCopilot";
import AdminInbox from "@/pages/AdminInbox";
import NotFound from "@/pages/not-found";
import { useEffect } from "react";
import { initGA } from "./lib/analytics";
import { useAnalytics } from "./hooks/use-analytics";
import { preloadImages } from "./lib/imagePreload";

import heroHome from '@assets/hero-home-optimized.webp';
import heroAbout from '@assets/pexels-divinetechygirl-1181264_1768697629858.jpg';
import heroServices from '@assets/pexels-tima-miroshnichenko-6914042_1768697629858.jpg';
import heroContact from '@assets/pexels-vlada-karpovich-8367814_1768697629859.jpg';
import heroResources from '@assets/pexels-pavel-danilyuk-7674852_1768731474746.jpg';

function Router() {
  const [location] = useLocation();

  // Track page views when routes change (Google Analytics integration)
  useAnalytics();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/services" component={Services} />
      <Route path="/services/blueprint-session" component={BlueprintSession} />
      <Route path="/services/foundation-build" component={FoundationBuild} />
      <Route path="/services/transformation-program" component={TransformationProgram} />
      <Route path="/services/product-transformation" component={ProductTransformation} />
      <Route path="/services/strategic-advisory" component={StrategicAdvisory} />
      <Route path="/community-audit" component={CommunityAudit} />
      <Route path="/contact" component={Contact} />
      <Route path="/resources" component={Resources} />
      <Route path="/faq" component={FAQ} />
      <Route path="/moat-framework" component={MoatFramework} />
      <Route path="/assessment" component={Assessment} />
      <Route path="/product-assessment" component={ProductAssessment} />
      <Route path="/admin" component={Admin} />
      <Route path="/admin/product" component={ProductAdmin} />
      <Route path="/login" component={Login} />
      <Route path="/forgot-password" component={ForgotPassword} />
      <Route path="/reset-password" component={ResetPassword} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/terms" component={Terms} />
      <Route path="/workshop" component={WorkshopWaitlist} />
      <Route path="/30-day-pilot" component={PilotWaitlist} />
      <Route path="/ai-adoption-sprint" component={AIAdoptionSprint} />
      <Route path="/guides/ai-adoption-office" component={AIAdoptionOffice} />
      <Route path="/guides/agent-productionization" component={AgentProductionization} />
      <Route path="/guides/new-economic-moats" component={NewEconomicMoats} />
      <Route path="/guides/accountability-gap" component={AccountabilityGap} />
      <Route path="/ai-consumption-calculator" component={AIConsumptionCalculator} />
      <Route path="/ai-skills-mapper" component={AISkillsMapper} />
      <Route path="/services/ai-compliance-copilot" component={AIComplianceCopilot} />
      <Route path="/admin/inbox" component={AdminInbox} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  // Initialize Google Analytics when app loads (Google Analytics integration)
  useEffect(() => {
    if (!import.meta.env.VITE_GA_MEASUREMENT_ID) {
      console.warn('Missing required Google Analytics key: VITE_GA_MEASUREMENT_ID');
    } else {
      initGA();
    }
  }, []);

  // Preload hero images for faster page loads
  useEffect(() => {
    preloadImages([heroHome, heroAbout, heroServices, heroContact, heroResources]);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
