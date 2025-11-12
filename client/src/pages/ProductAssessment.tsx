import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { productAssessmentQuestions, getProductScoreBand } from "@shared/productAssessmentQuestions";

const leadFormSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Valid email is required"),
  companyName: z.string().min(1, "Company name is required"),
  productName: z.string().min(1, "Product name is required"),
  role: z.string().min(1, "Role is required"),
  consentToEmail: z.boolean().refine((val) => val === true, {
    message: "You must agree to receive your results"
  })
});

type LeadFormData = z.infer<typeof leadFormSchema>;

type Step = "intro" | "questions" | "leadForm" | "confirmation";

export default function ProductAssessment() {
  const { toast } = useToast();
  const [step, setStep] = useState<Step>("intro");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, { optionText: string; optionIndex: number }>>({});
  const [totalScore, setTotalScore] = useState(0);
  const [scoreBand, setScoreBand] = useState("");

  const form = useForm<LeadFormData>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      companyName: "",
      productName: "",
      role: "",
      consentToEmail: false
    }
  });

  const submitAssessment = useMutation({
    mutationFn: async (data: {
      lead: LeadFormData;
      answers: Array<{ questionId: number; selectedOptionIndex: number }>;
    }) => {
      const response = await apiRequest("POST", "/api/product-assessments", data);
      return response.json();
    },
    onSuccess: (data: { totalScore: number; scoreBand: string }) => {
      setTotalScore(data.totalScore);
      setScoreBand(data.scoreBand);
      setStep("confirmation");
      toast({
        title: "Assessment Complete!",
        description: "Check your email for your detailed AI Risk score and recommendations."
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

  const currentQuestion = productAssessmentQuestions[currentQuestionIndex];
  const progress = ((Object.keys(answers).length) / productAssessmentQuestions.length) * 100;
  const isAnswered = answers[currentQuestion?.id] !== undefined;

  const handleAnswerSelect = (questionId: number, optionIndex: number, optionText: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: { optionText, optionIndex }
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < productAssessmentQuestions.length - 1) {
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
    const formattedAnswers = Object.entries(answers).map(([questionId, answer]) => ({
      questionId: parseInt(questionId),
      selectedOptionIndex: answer.optionIndex
    }));

    await submitAssessment.mutateAsync({
      lead: data,
      answers: formattedAnswers
    });
  };

  if (step === "intro") {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-5xl md:text-6xl font-bold mb-6" data-testid="heading-product-assessment">
                The AI Commoditization Risk Assessment
              </h1>
              <p className="text-2xl text-muted-foreground mb-4">
                For Product Managers Building in the Age of AI
              </p>
            </div>

            <Card className="mb-8">
              <CardContent className="pt-6">
                <p className="text-lg mb-6">
                  Evaluate whether your product roadmap is building defensible community infrastructure or commoditizable features that AI will replicate. Answer 20 questions honestly about your product and current roadmap to reveal your AI Commoditization Risk Level.
                </p>

                <div className="space-y-4 mb-6">
                  <h3 className="text-xl font-semibold">What you'll discover:</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 mr-2 mt-1 flex-shrink-0" />
                      <span>Your AI Commoditization Risk Level (0-60 points)</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 mr-2 mt-1 flex-shrink-0" />
                      <span>Specific vulnerabilities in your product strategy</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 mr-2 mt-1 flex-shrink-0" />
                      <span>Actionable recommendations to build genuine moats</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 mr-2 mt-1 flex-shrink-0" />
                      <span>Detailed vulnerability analysis by dimension</span>
                    </li>
                  </ul>
                </div>

                <div className="flex items-center justify-between text-sm text-muted-foreground border-t pt-4">
                  <span>Time: 5-7 minutes</span>
                  <span>Cost: Free</span>
                  <span>Email required for results</span>
                </div>
              </CardContent>
            </Card>

            <div className="text-center">
              <Button 
                size="lg" 
                className="rounded-full px-12 py-6 text-lg"
                onClick={() => setStep("questions")}
                data-testid="button-start-product-assessment"
              >
                Start Assessment
              </Button>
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
                  Question {currentQuestionIndex + 1} of {productAssessmentQuestions.length}
                </span>
                <span className="text-sm font-medium">
                  Section {currentQuestion.sectionNumber}: {currentQuestion.section}
                </span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            <Card className="mb-6">
              <CardContent className="pt-6">
                <div className="mb-4">
                  <span className="text-sm font-medium text-muted-foreground">
                    {currentQuestion.section}
                  </span>
                </div>
                <h2 className="text-2xl font-bold mb-6" data-testid={`question-${currentQuestion.id}`}>
                  {currentQuestion.question}
                </h2>

                <div className="space-y-3">
                  {currentQuestion.options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleAnswerSelect(currentQuestion.id, idx, option.text)}
                      className={`w-full text-left p-4 rounded-md border-2 transition-all hover-elevate ${
                        answers[currentQuestion.id]?.optionIndex === idx
                          ? "border-primary bg-primary/5"
                          : "border-border"
                      }`}
                      data-testid={`option-${currentQuestion.id}-${idx}`}
                    >
                      <div className="font-medium mb-1">{option.text}</div>
                      {option.example && (
                        <div className="text-sm text-muted-foreground">{option.example}</div>
                      )}
                      <div className="text-xs text-muted-foreground mt-2">{option.points} points</div>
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
                {currentQuestionIndex === productAssessmentQuestions.length - 1 ? "Complete" : "Next"}
                <ArrowRight className="w-4 h-4 ml-2" />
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
              <h2 className="text-4xl font-bold mb-4" data-testid="heading-product-results">See Your Results</h2>
              <div className="border-t-2 border-b-2 border-border py-4 mb-4">
                <p className="text-lg">You've completed the Product Assessment!</p>
              </div>
              <p className="text-lg mb-6">
                Enter your details below to get your:
              </p>
              <div className="space-y-2 text-left max-w-md mx-auto mb-8">
                <div className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 mr-2 mt-1 flex-shrink-0" />
                  <span>AI Commoditization Risk Score (0-60)</span>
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
                    <Label htmlFor="productName">Product Name *</Label>
                    <Input
                      id="productName"
                      placeholder="The product you're assessing"
                      {...form.register("productName")}
                      data-testid="input-productName"
                    />
                    {form.formState.errors.productName && (
                      <p className="text-sm text-destructive mt-1">{form.formState.errors.productName.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="role">Your Role *</Label>
                    <Input
                      id="role"
                      placeholder="e.g., Product Manager, VP of Product, Founder"
                      {...form.register("role")}
                      data-testid="input-role"
                    />
                    {form.formState.errors.role && (
                      <p className="text-sm text-destructive mt-1">{form.formState.errors.role.message}</p>
                    )}
                  </div>

                  <div className="flex items-start space-x-2 pt-4">
                    <Checkbox
                      id="consentToEmail"
                      checked={form.watch("consentToEmail")}
                      onCheckedChange={(checked) => form.setValue("consentToEmail", checked as boolean)}
                      data-testid="checkbox-consent"
                    />
                    <div className="grid gap-1.5 leading-none">
                      <label
                        htmlFor="consentToEmail"
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                      >
                        I agree to receive my assessment results and occasional emails from Build Moat
                      </label>
                      {form.formState.errors.consentToEmail && (
                        <p className="text-sm text-destructive">{form.formState.errors.consentToEmail.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="text-sm text-muted-foreground">
                    Your information is secure and will never be shared.
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full rounded-full"
                    disabled={submitAssessment.isPending}
                    data-testid="button-submit-lead"
                  >
                    {submitAssessment.isPending ? "Processing..." : "Get My Results"}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  if (step === "confirmation") {
    const scoreBandObj = getProductScoreBand(totalScore);
    
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="heading-confirmation">
                Your Product Assessment Results
              </h2>
              <p className="text-lg text-muted-foreground">
                Check your email for detailed recommendations
              </p>
            </div>

            <Card className="mb-8">
              <CardContent className="pt-8 pb-8">
                <div className="text-center mb-8">
                  <div className="inline-block bg-primary/10 border-2 border-primary rounded-lg px-8 py-6">
                    <div className="text-6xl font-bold mb-2" data-testid="score-value">{totalScore}</div>
                    <div className="text-lg text-muted-foreground">out of 60 points</div>
                  </div>
                </div>

                <div className="text-center mb-8">
                  <div className={`inline-block px-6 py-3 rounded-full text-lg font-bold ${
                    scoreBandObj.color === 'success' ? 'bg-green-100 text-green-800' :
                    scoreBandObj.color === 'moderate' ? 'bg-blue-100 text-blue-800' :
                    scoreBandObj.color === 'warning' ? 'bg-orange-100 text-orange-800' :
                    'bg-red-100 text-red-800'
                  }`} data-testid="score-band">
                    {scoreBand}
                  </div>
                  <p className="text-muted-foreground mt-4">{scoreBandObj.status}</p>
                </div>

                <div className="border-t pt-8">
                  <h3 className="text-xl font-bold mb-4">What's Next?</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 mr-2 mt-1 flex-shrink-0 text-primary" />
                      <span>Check your email for your detailed AI risk analysis and recommendations</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 mr-2 mt-1 flex-shrink-0 text-primary" />
                      <span>Review the specific actions you can take to reduce your product's AI commoditization risk</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 mr-2 mt-1 flex-shrink-0 text-primary" />
                      <span>Book a free strategy call to discuss how to build community-based defensibility into your product</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <div className="text-center">
              <Button
                size="lg"
                className="rounded-full px-8"
                onClick={() => window.open("https://calendly.com/emekaogb/moat-fit-call", "_blank")}
                data-testid="button-book-call"
              >
                Book Free Strategy Call
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
