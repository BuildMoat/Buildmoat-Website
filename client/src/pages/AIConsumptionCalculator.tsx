import { useState, useRef } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Card } from "@/components/ui/card";
import { ArrowRight, Calculator, TrendingDown, Users, Layers, DollarSign, CheckCircle, Loader2 } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface CalculationResults {
  shelfwareCost: number;
  adoptionRate: number;
  costPerActiveUser: number;
  fragmentation: string;
  fragmentationColor: string;
  tier: number;
  tierLabel: string;
  tierTitle: string;
  tierDescription: string;
  tierActions: string[];
}

interface FormData {
  companyName: string;
  aiSpend: number;
  employeeCount: number;
  usageRate: number;
  toolCount: number;
  industry: string;
}

export default function AIConsumptionCalculator() {
  const { toast } = useToast();
  const resultsRef = useRef<HTMLDivElement>(null);
  
  const [formData, setFormData] = useState<FormData>({
    companyName: "",
    aiSpend: 0,
    employeeCount: 0,
    usageRate: 15,
    toolCount: 0,
    industry: ""
  });
  
  const [results, setResults] = useState<CalculationResults | null>(null);
  const [email, setEmail] = useState("");
  const [emailSent, setEmailSent] = useState(false);

  const emailMutation = useMutation({
    mutationFn: async (data: { email: string; formData: FormData; results: CalculationResults }) => {
      const response = await apiRequest("POST", "/api/calculator-report", data);
      return response.json();
    },
    onSuccess: () => {
      setEmailSent(true);
      toast({
        title: "Report sent!",
        description: "Check your inbox for your personalized AI adoption analysis."
      });
    },
    onError: () => {
      toast({
        title: "Something went wrong",
        description: "Please try again or contact support.",
        variant: "destructive"
      });
    }
  });

  const calculateResults = () => {
    const { aiSpend, employeeCount, usageRate, toolCount } = formData;
    
    if (!formData.companyName || !aiSpend || !employeeCount || !toolCount || !formData.industry) {
      toast({
        title: "Please complete all fields",
        description: "All form fields are required to calculate your results.",
        variant: "destructive"
      });
      return;
    }

    const activeUsers = Math.round(employeeCount * (usageRate / 100));
    const shelfwareCost = Math.round(aiSpend * (1 - usageRate / 100));
    const costPerActiveUser = activeUsers > 0 ? Math.round(aiSpend / activeUsers) : 0;

    let fragmentation = "Low";
    let fragmentationColor = "text-cyan-500";
    if (toolCount >= 10) {
      fragmentation = "Critical";
      fragmentationColor = "text-red-600";
    } else if (toolCount >= 6) {
      fragmentation = "High";
      fragmentationColor = "text-orange-500";
    } else if (toolCount >= 3) {
      fragmentation = "Moderate";
      fragmentationColor = "text-orange-500";
    }

    let tier: number;
    let tierLabel: string;
    let tierTitle: string;
    let tierDescription: string;
    let tierActions: string[];

    if (usageRate < 20 || shelfwareCost > aiSpend * 0.7) {
      tier = 3;
      tierLabel = "TIER 3: TRANSFORMATION";
      tierTitle = "Full AI Transformation Program Required";
      tierDescription = "Your organization shows critical adoption barriers requiring comprehensive intervention. You need the full MOAT v2.0 Framework implementation: Mindset & Anxiety Reduction to address fear and resistance, Operations & Workflow Integration to embed AI into daily work, Adoption Habits & Peer-Led Scaling to activate champions across functions, and Transformation & Lasting Moat to build sustained competitive advantage.";
      tierActions = [
        "12-week transformation program",
        "Cross-platform workflow consolidation",
        "Vertical behavioral pilot implementation",
        "Participatory governance framework",
        "Agent governance protocols"
      ];
    } else if (usageRate < 40 || toolCount >= 8) {
      tier = 2;
      tierLabel = "TIER 2: ACCELERATION";
      tierTitle = "AI Adoption Office Setup Needed";
      tierDescription = "You have moderate usage but significant optimization opportunities. An AI Adoption Office will centralize governance, reduce tool fragmentation, and create the community infrastructure needed to scale adoption. Focus on consolidating workflows and implementing systematic adoption practices.";
      tierActions = [
        "8-week acceleration program",
        "Adoption office infrastructure setup",
        "Tool consolidation strategy",
        "Community governance protocols",
        "Middle manager activation program"
      ];
    } else {
      tier = 1;
      tierLabel = "TIER 1: OPTIMIZATION";
      tierTitle = "Blueprint Session for Optimization";
      tierDescription = "Your adoption rate shows promise, but there are still gaps to address. A diagnostic Blueprint Session will identify specific friction points, reveal shadow AI usage patterns, and create a targeted action plan to move from 40% to 70%+ adoption through community-driven interventions.";
      tierActions = [
        "Half-day Blueprint Session",
        "Adoption gap diagnostics",
        "Persona-specific friction mapping",
        "Quick-win community pilot design",
        "30-day action roadmap"
      ];
    }

    const calculatedResults: CalculationResults = {
      shelfwareCost,
      adoptionRate: usageRate,
      costPerActiveUser,
      fragmentation,
      fragmentationColor,
      tier,
      tierLabel,
      tierTitle,
      tierDescription,
      tierActions
    };

    setResults(calculatedResults);
    setEmailSent(false);

    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !results) return;
    
    emailMutation.mutate({
      email,
      formData,
      results
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="relative min-h-[50vh] flex items-end bg-foreground">
        <div className="relative z-10 w-full px-8 md:px-16 lg:px-20 pb-16 md:pb-24 pt-32">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sm font-medium tracking-[0.2em] text-background/60 mb-6">
              AI CONSUMPTION GAP CALCULATOR
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-background mb-6" data-testid="text-calculator-headline">
              Measure Your AI Adoption Gap
            </h1>
            <p className="text-xl text-background/80 leading-relaxed max-w-2xl mx-auto">
              Discover the delta between your AI spend and actual usage. Get actionable intervention recommendations.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-3xl mx-auto">
          <Card className="p-8 md:p-12">
            <div className="space-y-8">
              <div>
                <Label htmlFor="companyName" className="text-base font-semibold mb-2 block">
                  Company Name
                </Label>
                <p className="text-sm text-muted-foreground mb-3">This will personalize your report</p>
                <Input
                  id="companyName"
                  type="text"
                  placeholder="e.g., Acme Corp"
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  data-testid="input-company-name"
                />
              </div>

              <div>
                <Label htmlFor="aiSpend" className="text-base font-semibold mb-2 block">
                  Total Annual AI Tool Spend (USD)
                </Label>
                <p className="text-sm text-muted-foreground mb-3">Include all AI subscriptions, licenses, and platform costs</p>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                  <Input
                    id="aiSpend"
                    type="number"
                    placeholder="500000"
                    min="0"
                    step="10000"
                    className="pl-8"
                    value={formData.aiSpend || ""}
                    onChange={(e) => setFormData({ ...formData, aiSpend: parseFloat(e.target.value) || 0 })}
                    data-testid="input-ai-spend"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="employeeCount" className="text-base font-semibold mb-2 block">
                  Number of Employees with AI Tool Access
                </Label>
                <p className="text-sm text-muted-foreground mb-3">Total seats purchased across all AI tools</p>
                <Input
                  id="employeeCount"
                  type="number"
                  placeholder="250"
                  min="1"
                  value={formData.employeeCount || ""}
                  onChange={(e) => setFormData({ ...formData, employeeCount: parseInt(e.target.value) || 0 })}
                  data-testid="input-employee-count"
                />
              </div>

              <div>
                <div className="flex items-center gap-3 mb-2">
                  <Label className="text-base font-semibold">Estimated Active Usage Rate</Label>
                  <span className="bg-foreground text-background px-3 py-1 text-sm font-bold">
                    {formData.usageRate}%
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-4">What percentage of employees actively use AI tools weekly?</p>
                <Slider
                  value={[formData.usageRate]}
                  onValueChange={(value) => setFormData({ ...formData, usageRate: value[0] })}
                  min={5}
                  max={95}
                  step={5}
                  className="w-full"
                  data-testid="slider-usage-rate"
                />
                <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                  <span>5% - Minimal</span>
                  <span>50% - Moderate</span>
                  <span>95% - Excellent</span>
                </div>
              </div>

              <div>
                <Label htmlFor="toolCount" className="text-base font-semibold mb-2 block">
                  Number of Different AI Tools Deployed
                </Label>
                <p className="text-sm text-muted-foreground mb-3">Total distinct AI platforms/tools in use</p>
                <Input
                  id="toolCount"
                  type="number"
                  placeholder="8"
                  min="1"
                  value={formData.toolCount || ""}
                  onChange={(e) => setFormData({ ...formData, toolCount: parseInt(e.target.value) || 0 })}
                  data-testid="input-tool-count"
                />
              </div>

              <div>
                <Label className="text-base font-semibold mb-2 block">Primary Industry</Label>
                <p className="text-sm text-muted-foreground mb-3">This helps us provide relevant benchmarks</p>
                <Select
                  value={formData.industry}
                  onValueChange={(value) => setFormData({ ...formData, industry: value })}
                >
                  <SelectTrigger data-testid="select-industry">
                    <SelectValue placeholder="Select your industry" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="financial-services">Financial Services</SelectItem>
                    <SelectItem value="technology">Technology</SelectItem>
                    <SelectItem value="consulting">Consulting</SelectItem>
                    <SelectItem value="healthcare">Healthcare</SelectItem>
                    <SelectItem value="manufacturing">Manufacturing</SelectItem>
                    <SelectItem value="retail">Retail</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={calculateResults}
                size="lg"
                className="w-full"
                data-testid="button-calculate"
              >
                <Calculator className="w-5 h-5 mr-2" />
                Calculate Your AI Consumption Gap
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {results && (
        <section ref={resultsRef} className="py-16 md:py-24 px-8 md:px-16 lg:px-20 bg-muted/30">
          <div className="max-w-5xl mx-auto">
            <div className="mb-12">
              <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-4">
                YOUR RESULTS
              </p>
              <h2 className="text-3xl md:text-4xl font-bold">
                {formData.companyName}'s AI Consumption Analysis
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-red-100 p-2">
                    <TrendingDown className="w-5 h-5 text-red-600" />
                  </div>
                  <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Shelfware Cost</span>
                </div>
                <p className="text-3xl font-bold text-red-600" data-testid="text-shelfware-cost">
                  {formatCurrency(results.shelfwareCost)}
                </p>
                <p className="text-sm text-muted-foreground mt-2">Annual spend on unused AI capacity</p>
              </Card>

              <Card className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-orange-100 p-2">
                    <Users className="w-5 h-5 text-orange-600" />
                  </div>
                  <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Adoption Rate</span>
                </div>
                <p className="text-3xl font-bold text-orange-600" data-testid="text-adoption-rate">
                  {results.adoptionRate}%
                </p>
                <p className="text-sm text-muted-foreground mt-2">Active users vs. total seats</p>
              </Card>

              <Card className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-muted p-2">
                    <Layers className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Tool Fragmentation</span>
                </div>
                <p className={`text-3xl font-bold ${results.fragmentationColor}`} data-testid="text-fragmentation">
                  {results.fragmentation}
                </p>
                <p className="text-sm text-muted-foreground mt-2">Cross-platform complexity index</p>
              </Card>

              <Card className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-muted p-2">
                    <DollarSign className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Cost per Active User</span>
                </div>
                <p className="text-3xl font-bold" data-testid="text-cost-per-user">
                  {formatCurrency(results.costPerActiveUser)}
                </p>
                <p className="text-sm text-muted-foreground mt-2">Real cost of actual AI adoption</p>
              </Card>
            </div>

            <Card className="p-8 md:p-10 border-2 border-foreground mb-12">
              <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-3">
                {results.tierLabel}
              </p>
              <h3 className="text-2xl md:text-3xl font-bold mb-4" data-testid="text-tier-title">
                {results.tierTitle}
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-8">
                {results.tierDescription}
              </p>
              <div className="flex flex-wrap gap-3">
                {results.tierActions.map((action, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-2 bg-muted px-4 py-2 text-sm"
                  >
                    <span className="w-2 h-2 bg-foreground rounded-full"></span>
                    {action}
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-8 md:p-10 text-center">
              <h3 className="text-2xl font-bold mb-3">Get Your Personalized Report</h3>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Receive a detailed PDF analysis with industry benchmarks, persona-specific recommendations, and a roadmap to close your AI consumption gap.
              </p>
              
              {emailSent ? (
                <div className="bg-muted p-6 max-w-md mx-auto flex items-center gap-3 justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="font-medium">Report sent! Check your inbox for your personalized AI adoption analysis.</span>
                </div>
              ) : (
                <form onSubmit={handleEmailSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                  <Input
                    type="email"
                    placeholder="your.email@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1"
                    data-testid="input-email-report"
                  />
                  <Button 
                    type="submit" 
                    disabled={emailMutation.isPending}
                    data-testid="button-send-report"
                  >
                    {emailMutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      "Send Report"
                    )}
                  </Button>
                </form>
              )}
            </Card>
          </div>
        </section>
      )}

      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold leading-[1.1] tracking-tight mb-8">
            Ready to close your adoption gap?
          </h2>
          <p className="text-xl text-background/80 leading-relaxed mb-12 max-w-2xl mx-auto">
            Book a free 30-minute assessment to discuss your results and get personalized recommendations for your organization.
          </p>
          
          <a href="https://calendly.com/emekaogb/30min" target="_blank" rel="noopener noreferrer">
            <Button 
              size="lg"
              className="bg-background text-foreground font-medium px-8 py-6 text-base group hover:bg-background/90"
              data-testid="button-book-assessment"
            >
              Book Your Assessment
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </a>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}
