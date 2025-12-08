import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { 
  assessmentQuestions, 
  threatQuestions, 
  moatQuestions,
  getThreatScoreBand, 
  getMoatScoreBand,
  threatScoreBandInfo, 
  moatScoreBandInfo 
} from "@shared/assessmentQuestions";
import { insertLeadSchema } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { CheckCircle2, ArrowRight } from "lucide-react";
import logoUrl from "@assets/The-Moat-logo_1762421522052.png";

const leadFormSchema = insertLeadSchema.extend({
  role: z.string().min(1, "Please select your role"),
  companySize: z.string().min(1, "Please select company size"),
  industry: z.string().min(1, "Please select industry"),
  biggestChallenge: z.string().min(1, "Please share your biggest challenge"),
  consentToEmail: z.boolean().refine(val => val === true, "You must agree to receive your results")
});

type LeadFormData = z.infer<typeof leadFormSchema>;

type Step = "intro" | "threatQuestions" | "transition" | "moatQuestions" | "leadForm" | "confirmation";

// Store answers for both types of questions
interface ThreatAnswer {
  optionText: string;
  optionIndex: number;
  points: number;
}

interface MoatAnswer {
  sliderValue: number; // 1-10
}

export default function Assessment() {
  const [step, setStep] = useState<Step>("intro");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [threatAnswers, setThreatAnswers] = useState<Record<number, ThreatAnswer>>({});
  const [moatAnswers, setMoatAnswers] = useState<Record<number, MoatAnswer>>({});
  const [threatScore, setThreatScore] = useState(0);
  const [moatScore, setMoatScore] = useState(0);
  const { toast } = useToast();

  const form = useForm<LeadFormData>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      companyName: "",
      role: "",
      companySize: "",
      industry: "",
      biggestChallenge: "",
      howDidYouHear: "",
      consentToEmail: false
    }
  });

  const submitAssessment = useMutation({
    mutationFn: async (data: {
      lead: LeadFormData;
      threatAnswers: Array<{ questionNumber: number; selectedOptionIndex: number; points: number }>;
      moatAnswers: Array<{ questionNumber: number; sliderValue: number }>;
    }) => {
      const response = await apiRequest("POST", "/api/assessments", data);
      return response.json();
    },
    onSuccess: (data: { threatScore: number; moatScore: number }) => {
      setThreatScore(data.threatScore);
      setMoatScore(data.moatScore);
      setStep("confirmation");
      toast({
        title: "Assessment Complete!",
        description: "Check your email for your detailed results and recommendations."
      });
    },
    onError: () => {
      toast({
        title: "Submission Failed",
        description: "Please try again or contact us directly.",
        variant: "destructive"
      });
    }
  });

  const handleThreatAnswerSelect = (questionNumber: number, optionIndex: number, optionText: string, points: number) => {
    setThreatAnswers(prev => ({ ...prev, [questionNumber]: { optionText, optionIndex, points } }));
  };

  const handleMoatAnswerSelect = (questionNumber: number, sliderValue: number) => {
    setMoatAnswers(prev => ({ ...prev, [questionNumber]: { sliderValue } }));
  };

  const handleNextThreat = () => {
    if (currentQuestionIndex < threatQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Calculate threat score
      const score = Object.values(threatAnswers).reduce((sum, answer) => sum + answer.points, 0);
      setThreatScore(score);
      setCurrentQuestionIndex(0); // Reset for MOAT questions
      setStep("transition");
    }
  };

  const handleNextMoat = () => {
    if (currentQuestionIndex < moatQuestions.length - 1) {
      const nextIndex = currentQuestionIndex + 1;
      const nextQuestion = moatQuestions[nextIndex];
      
      // Initialize next question with default value if not already answered
      setMoatAnswers(prev => {
        if (prev[nextQuestion.number] === undefined) {
          return { ...prev, [nextQuestion.number]: { sliderValue: 5 } };
        }
        return prev;
      });
      
      setCurrentQuestionIndex(nextIndex);
    } else {
      // Calculate MOAT score
      const score = Object.values(moatAnswers).reduce((sum, answer) => sum + answer.sliderValue, 0);
      setMoatScore(score);
      setStep("leadForm");
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleLeadFormSubmit = async (data: LeadFormData) => {
    const formattedThreatAnswers = Object.entries(threatAnswers).map(([questionNumber, answer]) => ({
      questionNumber: parseInt(questionNumber),
      selectedOptionIndex: answer.optionIndex,
      points: answer.points
    }));

    const formattedMoatAnswers = Object.entries(moatAnswers).map(([questionNumber, answer]) => ({
      questionNumber: parseInt(questionNumber),
      sliderValue: answer.sliderValue
    }));

    await submitAssessment.mutateAsync({
      lead: data,
      threatAnswers: formattedThreatAnswers,
      moatAnswers: formattedMoatAnswers
    });
  };

  // Intro screen
  if (step === "intro") {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16 space-y-8">
              <div className="flex justify-center mb-8">
                <img 
                  src={logoUrl} 
                  alt="Build Moat Logo" 
                  className="h-16 md:h-20 w-auto"
                  data-testid="img-logo"
                />
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight" data-testid="heading-assessment">
                THE AI DEFENSIBILITY ASSESSMENT
              </h2>
              <h3 className="text-xl md:text-2xl lg:text-3xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                How exposed are you to AI commoditization of products? Discover how to build a moat in the AI era when AI copies your product.
              </h3>
              <div className="flex items-center justify-center gap-3 text-sm text-muted-foreground pt-4">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground/60"></span>
                  Less than 5 minutes
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground/60"></span>
                  30 questions
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground/60"></span>
                  Personalized roadmap
                </span>
              </div>
            </div>

            <Card className="mb-8">
              <CardContent className="pt-6">
                <div className="space-y-4 mb-8">
                  <h3 className="text-2xl font-semibold">Discover:</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-lg"><strong>Your Threat Score (0-100):</strong> Measure AI commoditization and competitive advantage risk when AI copies your product</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-lg"><strong>Your MOAT Score (0-200):</strong> Product moats vs AI competitors - what community as a defensible advantage you can build</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-lg"><strong>Your Strategic Position:</strong> Where you stand and what to do next</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-lg"><strong>Your 90-Day Roadmap:</strong> Exact next steps based on your unique situation</span>
                    </li>
                  </ul>
                </div>

                <div className="text-center py-4 border-t border-b">
                  <p className="text-muted-foreground">
                    Used by CEOs and Founders at companies from £1M-£50M revenue
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="text-center mb-12">
              <Button 
                size="lg" 
                className="rounded-full px-12 py-6 text-lg"
                onClick={() => setStep("threatQuestions")}
                data-testid="button-start-assessment"
              >
                START ASSESSMENT
              </Button>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="text-xl font-bold mb-4">THREAT ASSESSMENT: Product Moats vs AI Competitors</h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                      <span>How fast AI competitors can replicate your features</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Losing product differentiation to AI and customer loyalty</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                      <span>CAC trends and acquisition vulnerability</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Timeline until AI commoditization</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="text-xl font-bold mb-4">MOAT POTENTIAL</h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Mission Alignment opportunities</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Organic Leadership hidden in your base</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Authentic Engagement infrastructure gaps</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Tribal Identity possibilities</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="text-center mt-8">
              <p className="text-lg text-muted-foreground">
                Your personalized results in less than 5 minutes.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Threat Questions (Section 1)
  if (step === "threatQuestions") {
    const currentQuestion = threatQuestions[currentQuestionIndex];
    const isAnswered = threatAnswers[currentQuestion.number] !== undefined;
    const progress = ((Object.keys(threatAnswers).length) / threatQuestions.length) * 100;

    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-3xl mx-auto">
            <div className="mb-8">
              <div className="text-center mb-4">
                <p className="text-sm uppercase tracking-wider text-muted-foreground mb-2">
                  PART 1: Understanding Your AI Disruption Threat (5 minutes)
                </p>
                <p className="text-sm text-muted-foreground">
                  Select the answer that best describes your current situation. Be brutally honest. This assessment only works if you are.
                </p>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">
                  Question {currentQuestionIndex + 1} of {threatQuestions.length}
                </span>
                <span className="text-sm font-medium">
                  {Object.keys(threatAnswers).length} answered
                </span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            <Card className="mb-6">
              <CardContent className="pt-6">
                <div className="mb-4">
                  <span className="text-sm font-medium text-muted-foreground">
                    Threat Assessment
                  </span>
                </div>
                <h2 className="text-2xl font-bold mb-6" data-testid={`question-${currentQuestion.number}`}>
                  {currentQuestion.question}
                </h2>

                <div className="space-y-3">
                  {currentQuestion.options && currentQuestion.options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleThreatAnswerSelect(currentQuestion.number, idx, option.text, option.points)}
                      className={`w-full text-left p-4 rounded-md border-2 transition-all hover-elevate ${
                        threatAnswers[currentQuestion.number]?.optionIndex === idx
                          ? "border-primary bg-primary/5"
                          : "border-border"
                      }`}
                      data-testid={`option-${currentQuestion.number}-${idx}`}
                    >
                      {option.text}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-between gap-4">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentQuestionIndex === 0}
                className="rounded-full"
                data-testid="button-previous"
              >
                Previous
              </Button>
              <Button
                onClick={handleNextThreat}
                disabled={!isAnswered}
                className="rounded-full"
                data-testid="button-next"
              >
                {currentQuestionIndex === threatQuestions.length - 1 ? "See My Threat Score" : "Next"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Transition Screen
  if (step === "transition") {
    const threatBand = getThreatScoreBand(threatScore);
    const threatInfo = threatScoreBandInfo[threatBand as keyof typeof threatScoreBandInfo];

    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <Card>
              <CardContent className="pt-12 pb-12">
                <h2 className="text-2xl font-bold mb-4 uppercase tracking-wide">Your Threat Score:</h2>
                <div className="mb-8">
                  <div className="text-6xl font-bold mb-4" data-testid="text-threat-score">
                    {threatScore}/100
                  </div>
                  <div className={`text-2xl font-semibold mb-2 ${threatInfo.color}`}>
                    {threatInfo.title}
                  </div>
                  <p className="text-muted-foreground">
                    {threatInfo.description}
                  </p>
                </div>

                <div className="border-t border-b py-6 mb-8">
                  <h3 className="text-xl font-semibold mb-4">
                    Now let's assess what community moat you can build to defend yourself.
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    This next section takes 10 minutes and will reveal:
                  </p>
                  <ul className="space-y-2 text-left max-w-md mx-auto">
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Your hidden organic advocates</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Your tribal identity potential</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Your authentic engagement opportunities</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Your mission alignment strength</span>
                    </li>
                  </ul>
                </div>

                <Button 
                  size="lg" 
                  className="rounded-full px-12 py-6 text-lg"
                  onClick={() => {
                    setCurrentQuestionIndex(0);
                    // Initialize first MOAT question with default value
                    const firstMoatQuestion = moatQuestions[0];
                    setMoatAnswers(prev => {
                      if (prev[firstMoatQuestion.number] === undefined) {
                        return { ...prev, [firstMoatQuestion.number]: { sliderValue: 5 } };
                      }
                      return prev;
                    });
                    setStep("moatQuestions");
                  }}
                  data-testid="button-continue-to-part-2"
                >
                  CONTINUE TO PART 2
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // MOAT Questions (Section 2)
  if (step === "moatQuestions") {
    const currentQuestion = moatQuestions[currentQuestionIndex];
    const isAnswered = moatAnswers[currentQuestion.number] !== undefined;
    const progress = ((Object.keys(moatAnswers).length) / moatQuestions.length) * 100;
    const currentSliderValue = moatAnswers[currentQuestion.number]?.sliderValue || 5;

    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-3xl mx-auto">
            <div className="mb-8">
              <div className="text-center mb-4">
                <p className="text-sm uppercase tracking-wider text-muted-foreground mb-2">
                  PART 2: Discovering Your Community MOAT Potential (10 minutes)
                </p>
                <p className="text-sm text-muted-foreground">
                  Rate each statement from 1-10 where 1 = Strongly Disagree / Never and 10 = Strongly Agree / Always
                </p>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">
                  Question {currentQuestionIndex + 1} of {moatQuestions.length}
                </span>
                <span className="text-sm font-medium">
                  {Object.keys(moatAnswers).length} answered
                </span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            <Card className="mb-6">
              <CardContent className="pt-6">
                <div className="mb-4">
                  <span className="text-sm font-medium text-muted-foreground">
                    {currentQuestion.category}
                  </span>
                </div>
                <h2 className="text-2xl font-bold mb-8" data-testid={`question-${currentQuestion.number}`}>
                  {currentQuestion.question}
                </h2>

                <div className="space-y-6">
                  <div className="flex justify-between text-sm text-muted-foreground mb-2">
                    <span>1 - Strongly Disagree</span>
                    <span>10 - Strongly Agree</span>
                  </div>
                  <Slider
                    min={1}
                    max={10}
                    step={1}
                    value={[currentSliderValue]}
                    onValueChange={(value) => handleMoatAnswerSelect(currentQuestion.number, value[0])}
                    className="my-4"
                    data-testid={`slider-${currentQuestion.number}`}
                  />
                  <div className="text-center">
                    <div className="text-4xl font-bold" data-testid={`slider-value-${currentQuestion.number}`}>
                      {currentSliderValue}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-between gap-4">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentQuestionIndex === 0}
                className="rounded-full"
                data-testid="button-previous"
              >
                Previous
              </Button>
              <Button
                onClick={handleNextMoat}
                disabled={!isAnswered}
                className="rounded-full"
                data-testid="button-next"
              >
                {currentQuestionIndex === moatQuestions.length - 1 ? "Complete Assessment" : "Next"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Lead Form
  if (step === "leadForm") {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4" data-testid="heading-results">See Your Results</h2>
              <div className="border-t-2 border-b-2 border-border py-4 mb-4">
                <p className="text-lg">You've completed the AI Defensibility Assessment!</p>
              </div>
              <p className="text-lg mb-6">
                Enter your details below to get your:
              </p>
              <div className="space-y-2 text-left max-w-md mx-auto mb-8">
                <div className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 mr-2 mt-1 flex-shrink-0" />
                  <span>Threat Score (0-100) & MOAT Score (0-200)</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 mr-2 mt-1 flex-shrink-0" />
                  <span>Personalized recommendations</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 mr-2 mt-1 flex-shrink-0" />
                  <span>90-Day Roadmap</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 mr-2 mt-1 flex-shrink-0" />
                  <span>Strategic Position Analysis</span>
                </div>
              </div>
            </div>

            <Card>
              <CardContent className="pt-6">
                <form onSubmit={form.handleSubmit(handleLeadFormSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input
                        id="firstName"
                        {...form.register("firstName")}
                        data-testid="input-firstName"
                      />
                      {form.formState.errors.firstName && (
                        <p className="text-sm text-destructive mt-1">{form.formState.errors.firstName.message}</p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        id="lastName"
                        {...form.register("lastName")}
                        data-testid="input-lastName"
                      />
                      {form.formState.errors.lastName && (
                        <p className="text-sm text-destructive mt-1">{form.formState.errors.lastName.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      {...form.register("email")}
                      placeholder="We'll send your full results here"
                      data-testid="input-email"
                    />
                    {form.formState.errors.email && (
                      <p className="text-sm text-destructive mt-1">{form.formState.errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="companyName">Company Name *</Label>
                    <Input
                      id="companyName"
                      {...form.register("companyName")}
                      data-testid="input-companyName"
                    />
                    {form.formState.errors.companyName && (
                      <p className="text-sm text-destructive mt-1">{form.formState.errors.companyName.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="role">Your Role *</Label>
                    <Select onValueChange={(value) => form.setValue("role", value)}>
                      <SelectTrigger data-testid="select-role">
                        <SelectValue placeholder="Select your role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Founder/Owner">Founder/Owner</SelectItem>
                        <SelectItem value="CEO/Managing Director">CEO/Managing Director</SelectItem>
                        <SelectItem value="VP/Head of Marketing">VP/Head of Marketing</SelectItem>
                        <SelectItem value="VP/Head of Product">VP/Head of Product</SelectItem>
                        <SelectItem value="Other C-Suite">Other C-Suite</SelectItem>
                        <SelectItem value="Senior Leadership">Senior Leadership</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    {form.formState.errors.role && (
                      <p className="text-sm text-destructive mt-1">{form.formState.errors.role.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="companySize">Company Size *</Label>
                    <Select onValueChange={(value) => form.setValue("companySize", value)}>
                      <SelectTrigger data-testid="select-companySize">
                        <SelectValue placeholder="Select company size" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Just me">Just me</SelectItem>
                        <SelectItem value="2-10 employees">2-10 employees</SelectItem>
                        <SelectItem value="11-50 employees">11-50 employees</SelectItem>
                        <SelectItem value="51-200 employees">51-200 employees</SelectItem>
                        <SelectItem value="201-500 employees">201-500 employees</SelectItem>
                        <SelectItem value="500+ employees">500+ employees</SelectItem>
                      </SelectContent>
                    </Select>
                    {form.formState.errors.companySize && (
                      <p className="text-sm text-destructive mt-1">{form.formState.errors.companySize.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="industry">Industry *</Label>
                    <Select onValueChange={(value) => form.setValue("industry", value)}>
                      <SelectTrigger data-testid="select-industry">
                        <SelectValue placeholder="Select industry" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="SaaS/Software">SaaS/Software</SelectItem>
                        <SelectItem value="E-commerce/Retail">E-commerce/Retail</SelectItem>
                        <SelectItem value="Professional Services">Professional Services</SelectItem>
                        <SelectItem value="Education/Training">Education/Training</SelectItem>
                        <SelectItem value="Healthcare">Healthcare</SelectItem>
                        <SelectItem value="Financial Services">Financial Services</SelectItem>
                        <SelectItem value="Manufacturing">Manufacturing</SelectItem>
                        <SelectItem value="Media/Publishing">Media/Publishing</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    {form.formState.errors.industry && (
                      <p className="text-sm text-destructive mt-1">{form.formState.errors.industry.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="biggestChallenge">What's your biggest challenge right now? *</Label>
                    <Textarea
                      id="biggestChallenge"
                      {...form.register("biggestChallenge")}
                      placeholder="Tell us about your most pressing business challenge..."
                      rows={4}
                      data-testid="input-biggestChallenge"
                    />
                    {form.formState.errors.biggestChallenge && (
                      <p className="text-sm text-destructive mt-1">{form.formState.errors.biggestChallenge.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="howDidYouHear">How did you hear about us? (optional)</Label>
                    <Input
                      id="howDidYouHear"
                      {...form.register("howDidYouHear")}
                      placeholder="e.g., LinkedIn, Google, Referral..."
                      data-testid="input-howDidYouHear"
                    />
                  </div>

                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="consentToEmail"
                      checked={form.watch("consentToEmail")}
                      onCheckedChange={(checked) => form.setValue("consentToEmail", checked === true)}
                      data-testid="checkbox-consent"
                    />
                    <Label htmlFor="consentToEmail" className="text-sm leading-relaxed">
                      I agree to receive my assessment results via email and occasional insights about building defensible competitive advantages. *
                    </Label>
                  </div>
                  {form.formState.errors.consentToEmail && (
                    <p className="text-sm text-destructive mt-1">{form.formState.errors.consentToEmail.message}</p>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full rounded-full"
                    disabled={submitAssessment.isPending}
                    data-testid="button-submit"
                  >
                    {submitAssessment.isPending ? "Submitting..." : "Get My Results"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // Confirmation/Results Screen
  if (step === "confirmation") {
    const threatBand = getThreatScoreBand(threatScore);
    const moatBand = getMoatScoreBand(moatScore);
    const threatInfo = threatScoreBandInfo[threatBand as keyof typeof threatScoreBandInfo];
    const moatInfo = moatScoreBandInfo[moatBand as keyof typeof moatScoreBandInfo];

    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Your Assessment Results</h1>
              <p className="text-lg text-muted-foreground">
                Check your email for your detailed analysis and recommendations.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="text-sm uppercase tracking-wide text-muted-foreground mb-2">Threat Score</h3>
                  <div className="text-5xl font-bold mb-3" data-testid="text-final-threat-score">
                    {threatScore}/100
                  </div>
                  <div className={`text-xl font-semibold mb-2 ${threatInfo.color}`}>
                    {threatInfo.title}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {threatInfo.description}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="text-sm uppercase tracking-wide text-muted-foreground mb-2">MOAT Score</h3>
                  <div className="text-5xl font-bold mb-3" data-testid="text-final-moat-score">
                    {moatScore}/200
                  </div>
                  <div className={`text-xl font-semibold mb-2 ${moatInfo.color}`}>
                    {moatInfo.title}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {moatInfo.description}
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card className="mb-8">
              <CardContent className="pt-6">
                <h3 className="text-2xl font-bold mb-4">What's Next?</h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 mr-3 mt-1 flex-shrink-0 text-primary" />
                    <div>
                      <p className="font-semibold">Check Your Email</p>
                      <p className="text-sm text-muted-foreground">We've sent your detailed results and recommendations.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 mr-3 mt-1 flex-shrink-0 text-primary" />
                    <div>
                      <p className="font-semibold">Review Your 90-Day Roadmap</p>
                      <p className="text-sm text-muted-foreground">Specific actions tailored to your scores and situation.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 mr-3 mt-1 flex-shrink-0 text-primary" />
                    <div>
                      <p className="font-semibold">Book a MOAT Audit</p>
                      <p className="text-sm text-muted-foreground">Get expert guidance on building your defensible moat.</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 text-center">
                  <Button 
                    size="lg" 
                    className="rounded-full px-12"
                    asChild
                    data-testid="button-book-audit"
                  >
                    <a href="https://calendly.com/buildmoat/moat-audit" target="_blank" rel="noopener noreferrer">
                      Book Your MOAT Audit
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="text-center">
              <Button
                variant="outline"
                onClick={() => window.location.href = "/"}
                className="rounded-full"
                data-testid="button-home"
              >
                Back to Home
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
