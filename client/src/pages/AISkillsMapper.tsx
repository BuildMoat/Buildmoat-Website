import { useState, useRef } from "react";
import { scrollToDemo } from "@/lib/scrollToDemo";
import Navigation from "@/components/Navigation";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { ArrowRight, Brain, Target, Users, Zap, BookOpen, Calendar, Loader2, CheckCircle, Mail } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface FormData {
  fullName: string;
  email: string;
  jobTitle: string;
  company: string;
  roleType: string;
  teamSize: string;
  aiUsage: string;
  tasksAndTools: string;
  aiChallenge: string;
  urgency: string;
}

export default function AISkillsMapper() {
  const { toast } = useToast();
  const resultsRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    jobTitle: "",
    company: "",
    roleType: "",
    teamSize: "",
    aiUsage: "",
    tasksAndTools: "",
    aiChallenge: "",
    urgency: "",
  });

  const [reportHtml, setReportHtml] = useState<string | null>(null);

  const submitMutation = useMutation({
    mutationFn: async (data: FormData) => {
      const response = await apiRequest("POST", "/api/skills-mapper", data);
      return response.json();
    },
    onSuccess: (data) => {
      if (data.reportHtml) {
        setReportHtml(data.reportHtml);
        setTimeout(() => {
          resultsRef.current?.scrollIntoView({ behavior: "smooth" });
        }, 200);
      }
      toast({
        title: "Report generated!",
        description: "Your personalized AI Skills Report has been sent to your email.",
      });
    },
    onError: () => {
      toast({
        title: "Something went wrong",
        description: "Please try again or contact support.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const missing = [];
    if (!formData.fullName) missing.push("name");
    if (!formData.email) missing.push("email");
    if (!formData.jobTitle) missing.push("job title");
    if (!formData.company) missing.push("company");
    if (!formData.roleType) missing.push("role type");
    if (!formData.teamSize) missing.push("team size");
    if (!formData.aiUsage) missing.push("AI usage");
    if (!formData.tasksAndTools) missing.push("tasks & tools");
    if (!formData.aiChallenge) missing.push("AI challenge");
    if (!formData.urgency) missing.push("urgency");

    if (missing.length > 0) {
      toast({
        title: "Please complete all fields",
        description: `Missing: ${missing.join(", ")}`,
        variant: "destructive",
      });
      return;
    }

    submitMutation.mutate(formData);
  };

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="AI Skills Mapper | Evidencing AI Accountability"
        description="Get your personalised AI Skills Development Report in 60 seconds. AI-powered readiness assessment, skills gap analysis, and a 30-day action plan for regulated financial services professionals."
        canonical="/ai-skills-mapper"
      />
      <Navigation />

      <section className="relative min-h-[70vh] flex items-center justify-center bg-black text-white overflow-hidden">
        <div className="dark-grid-overlay absolute inset-0" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-24 text-center">
          <p
            className="text-xs uppercase tracking-[4px] text-neutral-400 mb-6"
            data-testid="text-hero-label"
          >
            Free AI Skills Assessment
          </p>
          <h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]"
            data-testid="text-hero-title"
          >
            Map Your AI Skills Gap
          </h1>
          <p
            className="text-lg md:text-xl text-neutral-300 max-w-2xl mx-auto mb-10 leading-relaxed"
            data-testid="text-hero-subtitle"
          >
            Get a personalized AI Skills Development Report in 60 seconds. Powered by AI, tailored to your role, team, and challenges.
          </p>
          <Button
            onClick={scrollToForm}
            variant="outline"
            className="border-white text-white bg-white/10 backdrop-blur-sm"
            data-testid="button-scroll-to-form"
          >
            Get Your Free Report <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </section>

      <section className="py-20 px-6 bg-neutral-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4" data-testid="text-how-it-works">
            How It Works
          </h2>
          <p className="text-neutral-600 text-center mb-16 max-w-2xl mx-auto">
            Three steps to your personalized AI skills roadmap
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: BookOpen,
                step: "01",
                title: "Tell Us About Your Role",
                description: "Share your job title, team size, current AI usage, and the tools you work with daily.",
              },
              {
                icon: Brain,
                step: "02",
                title: "AI Analyzes Your Profile",
                description: "Our AI engine maps your current skills against role-specific AI opportunities and industry benchmarks.",
              },
              {
                icon: Target,
                step: "03",
                title: "Get Your Report",
                description: "Receive a personalized skills gap analysis, 30-day action plan, and recommended resources via email.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-black text-white mb-6">
                  <item.icon className="h-6 w-6" />
                </div>
                <p className="text-xs uppercase tracking-[3px] text-neutral-400 mb-2">{item.step}</p>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-neutral-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6" ref={formRef}>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4" data-testid="text-form-title">
            Get Your Free AI Skills Report
          </h2>
          <p className="text-neutral-600 text-center mb-12 max-w-xl mx-auto">
            Fill in the details below and we'll generate your personalized report in about 60 seconds.
          </p>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  placeholder="Jane Smith"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  data-testid="input-full-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Work Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="jane@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  data-testid="input-email"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="jobTitle">Job Title</Label>
                <Input
                  id="jobTitle"
                  placeholder="Head of AI / VP Operations / etc."
                  value={formData.jobTitle}
                  onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                  data-testid="input-job-title"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company">Company</Label>
                <Input
                  id="company"
                  placeholder="Your company name"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  data-testid="input-company"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="mapper-role-type">Role Type</Label>
                <Select
                  value={formData.roleType}
                  onValueChange={(value) => setFormData({ ...formData, roleType: value })}
                >
                  <SelectTrigger id="mapper-role-type" data-testid="select-role-type">
                    <SelectValue placeholder="Select your role type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="leadership">Leadership / C-Suite</SelectItem>
                    <SelectItem value="management">Management / Director</SelectItem>
                    <SelectItem value="specialist">Specialist / Individual Contributor</SelectItem>
                    <SelectItem value="operations">Operations / Process</SelectItem>
                    <SelectItem value="change">Change / Transformation</SelectItem>
                    <SelectItem value="innovation">Innovation / Strategy</SelectItem>
                    <SelectItem value="risk">Risk / Compliance</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="mapper-team-size">Team Size</Label>
                <Select
                  value={formData.teamSize}
                  onValueChange={(value) => setFormData({ ...formData, teamSize: value })}
                >
                  <SelectTrigger id="mapper-team-size" data-testid="select-team-size">
                    <SelectValue placeholder="How many people on your team?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="just-me">Just me</SelectItem>
                    <SelectItem value="2-5">2-5 people</SelectItem>
                    <SelectItem value="6-20">6-20 people</SelectItem>
                    <SelectItem value="21-50">21-50 people</SelectItem>
                    <SelectItem value="51-200">51-200 people</SelectItem>
                    <SelectItem value="200+">200+ people</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="mapper-ai-usage">Current AI Usage Level</Label>
              <Select
                value={formData.aiUsage}
                onValueChange={(value) => setFormData({ ...formData, aiUsage: value })}
              >
                <SelectTrigger id="mapper-ai-usage" data-testid="select-ai-usage">
                  <SelectValue placeholder="How much does your team use AI today?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="not-at-all">Not at all - We haven't started</SelectItem>
                  <SelectItem value="experimenting">Experimenting - A few individuals trying things</SelectItem>
                  <SelectItem value="some-adoption">Some adoption - Used in specific workflows</SelectItem>
                  <SelectItem value="widespread">Widespread - Most team members use AI regularly</SelectItem>
                  <SelectItem value="embedded">Fully embedded - AI is core to how we work</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="tasksAndTools">Key Tasks & Tools You Use</Label>
              <p className="text-xs text-neutral-500">
                Describe your day-to-day tasks and the tools/software you currently use (e.g. Excel, Salesforce, Slack, etc.)
              </p>
              <Textarea
                id="tasksAndTools"
                placeholder="I manage project timelines using Monday.com, create reports in Excel, communicate via Slack, and do client presentations in PowerPoint..."
                value={formData.tasksAndTools}
                onChange={(e) => setFormData({ ...formData, tasksAndTools: e.target.value })}
                className="min-h-[100px]"
                data-testid="textarea-tasks-tools"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="mapper-ai-challenge">Biggest AI Challenge</Label>
              <Select
                value={formData.aiChallenge}
                onValueChange={(value) => setFormData({ ...formData, aiChallenge: value })}
              >
                <SelectTrigger id="mapper-ai-challenge" data-testid="select-ai-challenge">
                  <SelectValue placeholder="What's your biggest AI adoption challenge?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dont-know-where-to-start">Don't know where to start</SelectItem>
                  <SelectItem value="team-resistance">Team resistance to change</SelectItem>
                  <SelectItem value="too-many-tools">Too many tools, not enough clarity</SelectItem>
                  <SelectItem value="no-clear-roi">Can't demonstrate clear ROI</SelectItem>
                  <SelectItem value="skills-gap">Team lacks the right skills</SelectItem>
                  <SelectItem value="leadership-buy-in">Need leadership buy-in</SelectItem>
                  <SelectItem value="security-compliance">Security and compliance concerns</SelectItem>
                  <SelectItem value="scaling">Scaling from pilots to organisation-wide</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="mapper-urgency">How Urgent Is This?</Label>
              <Select
                value={formData.urgency}
                onValueChange={(value) => setFormData({ ...formData, urgency: value })}
              >
                <SelectTrigger id="mapper-urgency" data-testid="select-urgency">
                  <SelectValue placeholder="When do you need to act?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="exploring">Just exploring for now</SelectItem>
                  <SelectItem value="next-quarter">Planning for next quarter</SelectItem>
                  <SelectItem value="this-month">Need to act this month</SelectItem>
                  <SelectItem value="urgent">Urgent - falling behind competitors</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              type="submit"
              disabled={submitMutation.isPending}
              className="w-full bg-black text-white"
              data-testid="button-submit"
            >
              {submitMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating Your Report...
                </>
              ) : (
                <>
                  Generate My AI Skills Report <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>

            <p className="text-xs text-neutral-400 text-center">
              Your report will be generated by AI and emailed to you. We respect your privacy.
            </p>
          </form>
        </div>
      </section>

      {submitMutation.isPending && (
        <section className="py-16 px-6 bg-neutral-50">
          <div className="max-w-xl mx-auto text-center">
            <Loader2 className="h-12 w-12 animate-spin mx-auto mb-6 text-neutral-400" />
            <h3 className="text-2xl font-bold mb-3">Analyzing Your Profile</h3>
            <p className="text-neutral-600">
              Our AI is mapping your skills, identifying opportunities, and building your personalized development plan. This typically takes 30-60 seconds.
            </p>
          </div>
        </section>
      )}

      {reportHtml && (
        <section className="py-20 px-6 bg-neutral-50" ref={resultsRef}>
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <CheckCircle className="h-6 w-6 text-green-600" />
              <h2 className="text-3xl font-bold" data-testid="text-report-title">Your AI Skills Report</h2>
            </div>

            <div className="flex items-center gap-2 mb-8 p-4 bg-green-50 border border-green-200">
              <Mail className="h-5 w-5 text-green-600" />
              <p className="text-green-800 text-sm">
                This report has also been sent to your email for future reference.
              </p>
            </div>

            <Card className="p-8 md:p-12 mb-12">
              <div
                dangerouslySetInnerHTML={{ __html: reportHtml }}
                className="prose prose-neutral max-w-none"
                data-testid="div-report-content"
              />
            </Card>

            <div className="bg-black text-white p-8 md:p-12 text-center">
              <h3 className="text-2xl font-bold mb-4">Want to Go Deeper?</h3>
              <p className="text-neutral-300 mb-8 max-w-lg mx-auto">
                Book a free discovery call to discuss your report and explore how BuildMoat can accelerate your team's AI adoption.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="outline"
                  className="border-white text-white bg-white/10 backdrop-blur-sm"
                  data-testid="link-book-call"
                  onClick={scrollToDemo}
                >
                  <Calendar className="mr-2 h-4 w-4" /> Book a Discovery Call
                </Button>
                <Button
                  variant="outline"
                  className="border-white/30 text-white bg-white/5 backdrop-blur-sm"
                  onClick={() => {
                    setReportHtml(null);
                    setFormData({
                      fullName: "",
                      email: "",
                      jobTitle: "",
                      company: "",
                      roleType: "",
                      teamSize: "",
                      aiUsage: "",
                      tasksAndTools: "",
                      aiChallenge: "",
                      urgency: "",
                    });
                    scrollToForm();
                  }}
                  data-testid="button-start-over"
                >
                  Start Over
                </Button>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            What's In Your Report
          </h2>
          <p className="text-neutral-600 text-center mb-16 max-w-2xl mx-auto">
            A comprehensive, AI-generated assessment tailored to your specific role and challenges
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Target,
                title: "AI Readiness Score",
                description: "A 0-100 score based on your current AI maturity, usage patterns, and team dynamics.",
              },
              {
                icon: Brain,
                title: "Skills Gap Analysis",
                description: "Specific skills you need to develop, prioritized by impact and urgency.",
              },
              {
                icon: Zap,
                title: "Role-Specific Opportunities",
                description: "5 AI use cases tailored to your exact job title, tasks, and tools.",
              },
              {
                icon: Calendar,
                title: "30-Day Action Plan",
                description: "Week-by-week breakdown of concrete steps you can take immediately.",
              },
              {
                icon: BookOpen,
                title: "Curated Resources",
                description: "Hand-picked learning resources, tools, and frameworks for your role.",
              },
              {
                icon: Users,
                title: "Team Adoption Strategy",
                description: "Practical advice on rolling AI adoption across your entire team.",
              },
            ].map((item) => (
              <Card key={item.title} className="p-6">
                <item.icon className="h-6 w-6 mb-4" />
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-neutral-600 text-sm leading-relaxed">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="dark-grid-surface py-20 px-6 bg-black text-white">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[4px] text-neutral-400 mb-6">Built by BuildMoat</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            The AI Adoption Gap Is Real
          </h2>
          <p className="text-neutral-300 text-lg mb-4 leading-relaxed">
            85% of enterprise AI projects fail to deliver value. The problem isn't the technology. It's the human infrastructure around it.
          </p>
          <p className="text-neutral-400 mb-10 leading-relaxed">
            BuildMoat helps enterprise teams close the adoption gap through community-driven behavior change and the MOAT Framework.
          </p>
          <Button
            onClick={scrollToForm}
            variant="outline"
            className="border-white text-white bg-white/10 backdrop-blur-sm"
            data-testid="button-bottom-cta"
          >
            Map Your Skills Now <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
