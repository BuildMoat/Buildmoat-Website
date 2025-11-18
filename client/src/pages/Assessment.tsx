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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { assessmentQuestions, getScoreBand, scoreBandInfo } from "@shared/assessmentQuestions";
import { insertLeadSchema } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { CheckCircle2, ArrowRight } from "lucide-react";

const leadFormSchema = insertLeadSchema.extend({
  role: z.string().min(1, "Please select your role"),
  companySize: z.string().min(1, "Please select company size"),
  industry: z.string().min(1, "Please select industry"),
  biggestChallenge: z.string().min(1, "Please share your biggest challenge"),
  consentToEmail: z.boolean().refine(val => val === true, "You must agree to receive your results")
});

type LeadFormData = z.infer<typeof leadFormSchema>;

type Step = "intro" | "questions" | "leadForm" | "confirmation";

export default function Assessment() {
  const [step, setStep] = useState<Step>("intro");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, { optionText: string; optionIndex: number }>>({});
  const [totalScore, setTotalScore] = useState(0);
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
      answers: Array<{ questionNumber: number; selectedOptionIndex: number }>;
    }) => {
      const response = await apiRequest("POST", "/api/assessments", data);
      return response.json();
    },
    onSuccess: (data: { totalScore: number }) => {
      setTotalScore(data.totalScore);
      setStep("confirmation");
      toast({
        title: "Assessment Complete!",
        description: "Check your email for your detailed MOAT score and recommendations."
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

  const handleAnswerSelect = (questionNumber: number, optionIndex: number, optionText: string) => {
    setAnswers(prev => ({ ...prev, [questionNumber]: { optionText, optionIndex } }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < assessmentQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setStep("leadForm");
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleLeadFormSubmit = async (data: LeadFormData) => {
    const formattedAnswers = Object.entries(answers).map(([questionNumber, answer]) => ({
      questionNumber: parseInt(questionNumber),
      selectedOptionIndex: answer.optionIndex
    }));

    await submitAssessment.mutateAsync({
      lead: data,
      answers: formattedAnswers
    });
  };

  const progress = ((Object.keys(answers).length) / assessmentQuestions.length) * 100;
  const currentQuestion = assessmentQuestions[currentQuestionIndex];
  const isAnswered = answers[currentQuestion.number] !== undefined;

  if (step === "intro") {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-sm uppercase tracking-wider text-muted-foreground mb-4">
                THE MOAT READINESS ASSESSMENT
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight" data-testid="heading-assessment">
                How exposed are you to AI disruption, and what community moat can you build to defend yourself?
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                15 minutes | 30 questions | Personalized strategy roadmap
              </p>
            </div>

            <Card className="mb-8">
              <CardContent className="pt-6">
                <div className="space-y-4 mb-8">
                  <h3 className="text-2xl font-semibold">Discover:</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-lg"><strong>Your Threat Score (0-100):</strong> How vulnerable you are to AI commoditization</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-lg"><strong>Your MOAT Score (0-200):</strong> What defensible community advantage you can build</span>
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
                onClick={() => setStep("questions")}
                data-testid="button-start-assessment"
              >
                START ASSESSMENT
              </Button>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="text-xl font-bold mb-4">THREAT ASSESSMENT</h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                      <span>How fast competitors can replicate your features</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Customer switching behavior and loyalty</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                      <span>CAC trends and acquisition vulnerability</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Timeline until commoditization</span>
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
                Your personalized results in 15 minutes.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === "questions") {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-3xl mx-auto">
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">
                  Question {currentQuestionIndex + 1} of {assessmentQuestions.length}
                </span>
                <span className="text-sm font-medium">
                  {Object.keys(answers).length} answered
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
                <h2 className="text-2xl font-bold mb-6" data-testid={`question-${currentQuestion.number}`}>
                  {currentQuestion.question}
                </h2>

                <div className="space-y-3">
                  {currentQuestion.options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleAnswerSelect(currentQuestion.number, idx, option.text)}
                      className={`w-full text-left p-4 rounded-md border-2 transition-all hover-elevate ${
                        answers[currentQuestion.number]?.optionIndex === idx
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
                onClick={handleNext}
                disabled={!isAnswered}
                className="rounded-full"
                data-testid="button-next"
              >
                {currentQuestionIndex === assessmentQuestions.length - 1 ? "Complete" : "Next"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === "leadForm") {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4" data-testid="heading-results">See Your Results</h2>
              <div className="border-t-2 border-b-2 border-border py-4 mb-4">
                <p className="text-lg">You've completed the MOAT Assessment!</p>
              </div>
              <p className="text-lg mb-6">
                Enter your details below to get your:
              </p>
              <div className="space-y-2 text-left max-w-md mx-auto mb-8">
                <div className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 mr-2 mt-1 flex-shrink-0" />
                  <span>Defensibility Score (0-100)</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 mr-2 mt-1 flex-shrink-0" />
                  <span>Personalized recommendations</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 mr-2 mt-1 flex-shrink-0" />
                  <span>Detailed vulnerability analysis</span>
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
                        <SelectItem value="CMO/VP Marketing">CMO/VP Marketing</SelectItem>
                        <SelectItem value="Head of Growth">Head of Growth</SelectItem>
                        <SelectItem value="Director/Manager">Director/Manager</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    {form.formState.errors.role && (
                      <p className="text-sm text-destructive mt-1">{form.formState.errors.role.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="industry">Industry *</Label>
                    <Select onValueChange={(value) => form.setValue("industry", value)}>
                      <SelectTrigger data-testid="select-industry">
                        <SelectValue placeholder="Select industry" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="B2B SaaS/Technology">B2B SaaS/Technology</SelectItem>
                        <SelectItem value="Professional Services">Professional Services</SelectItem>
                        <SelectItem value="E-commerce/Retail">E-commerce/Retail</SelectItem>
                        <SelectItem value="Healthcare">Healthcare</SelectItem>
                        <SelectItem value="Financial Services">Financial Services</SelectItem>
                        <SelectItem value="Education">Education</SelectItem>
                        <SelectItem value="Manufacturing">Manufacturing</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    {form.formState.errors.industry && (
                      <p className="text-sm text-destructive mt-1">{form.formState.errors.industry.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="companySize">Company Size *</Label>
                    <Select onValueChange={(value) => form.setValue("companySize", value)}>
                      <SelectTrigger data-testid="select-companySize">
                        <SelectValue placeholder="Select company size" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1-10">1-10 employees</SelectItem>
                        <SelectItem value="11-50">11-50 employees</SelectItem>
                        <SelectItem value="51-200">51-200 employees</SelectItem>
                        <SelectItem value="201-500">201-500 employees</SelectItem>
                        <SelectItem value="501+">501+ employees</SelectItem>
                      </SelectContent>
                    </Select>
                    {form.formState.errors.companySize && (
                      <p className="text-sm text-destructive mt-1">{form.formState.errors.companySize.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="biggestChallenge">What's your biggest challenge right now? *</Label>
                    <Textarea
                      id="biggestChallenge"
                      {...form.register("biggestChallenge")}
                      placeholder="e.g., Rising customer acquisition costs, low retention, commoditization pressure..."
                      className="resize-none"
                      rows={3}
                      data-testid="input-biggestChallenge"
                    />
                    {form.formState.errors.biggestChallenge && (
                      <p className="text-sm text-destructive mt-1">{form.formState.errors.biggestChallenge.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="howDidYouHear">How did you hear about us?</Label>
                    <Select onValueChange={(value) => form.setValue("howDidYouHear", value)}>
                      <SelectTrigger data-testid="select-howDidYouHear">
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="LinkedIn">LinkedIn</SelectItem>
                        <SelectItem value="X (Twitter)">X (Twitter)</SelectItem>
                        <SelectItem value="Search Engine">Search Engine</SelectItem>
                        <SelectItem value="Referral">Referral</SelectItem>
                        <SelectItem value="Newsletter">Newsletter</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="border-t pt-6">
                    <div className="flex items-start space-x-3">
                      <Checkbox
                        id="consent"
                        checked={form.watch("consentToEmail")}
                        onCheckedChange={(checked) => form.setValue("consentToEmail", checked as boolean)}
                        data-testid="checkbox-consent"
                      />
                      <div className="flex-1">
                        <Label
                          htmlFor="consent"
                          className="text-sm font-normal cursor-pointer"
                        >
                          I agree to receive my results and occasional emails from BuildMoat. Unsubscribe anytime.
                        </Label>
                        {form.formState.errors.consentToEmail && (
                          <p className="text-sm text-destructive mt-1">{form.formState.errors.consentToEmail.message}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full rounded-full"
                    disabled={submitAssessment.isPending}
                    data-testid="button-submit-assessment"
                  >
                    {submitAssessment.isPending ? "Submitting..." : (
                      <>
                        Get My Results <ArrowRight className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>

                  <p className="text-sm text-center text-muted-foreground">
                    Your information is secure and will never be shared.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  if (step === "confirmation") {
    const scoreBand = getScoreBand(totalScore);
    const bandInfo = scoreBandInfo[scoreBand as keyof typeof scoreBandInfo];

    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-8">
              <CheckCircle2 className="w-20 h-20 mx-auto mb-6 text-green-600" />
              <h2 className="text-4xl font-bold mb-4">Assessment Complete!</h2>
            </div>

            <Card className="mb-8">
              <CardContent className="pt-6">
                <div className="mb-6">
                  <div className="text-6xl font-bold mb-4" data-testid="score-value">{totalScore}</div>
                  <div className={`text-2xl font-semibold ${bandInfo.color}`} data-testid="score-band">
                    {bandInfo.title}
                  </div>
                  <div className="text-muted-foreground mt-2">
                    Score Range: {bandInfo.range}
                  </div>
                </div>

                <p className="text-lg mb-6">
                  {bandInfo.description}
                </p>

                <div className="bg-muted/50 p-6 rounded-md">
                  <p className="font-semibold mb-2">What's Next?</p>
                  <p className="text-sm text-muted-foreground">
                    We've sent your detailed MOAT assessment results to your email. This includes:
                  </p>
                  <ul className="text-sm text-left mt-4 space-y-2">
                    <li className="flex items-start">
                      <CheckCircle2 className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Category-by-category breakdown of your scores</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Specific recommendations for strengthening your moat</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Action steps you can take immediately</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <p className="text-lg font-semibold">
                Ready to build your competitive moat?
              </p>
              <Button
                size="lg"
                className="rounded-full px-12"
                onClick={() => window.open("https://calendly.com/emekaogb/moat-fit-call", "_blank")}
                data-testid="button-book-call"
              >
                Book a MOAT Fit Call
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
