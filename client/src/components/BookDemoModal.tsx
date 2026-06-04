import { useState, useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { useDemoModal } from "@/contexts/DemoModalContext";

const SUB_SECTORS = [
  "Bank",
  "Building Society",
  "Challenger Bank",
  "Consultancy",
  "Consumer Credit",
  "Credit Union",
  "Fintech",
  "Asset Manager",
  "Wealth Manager",
  "Insurance",
  "Mortgage",
  "Investment Platform",
  "Pensions",
  "Payments",
];

const COMPANY_SIZES = [
  "1–50",
  "51–200",
  "201–500",
  "501–1,000",
  "1,000+",
];

const CHALLENGES = [
  "Evidencing human oversight of AI",
  "SM&CR accountability mapping",
  "Regulatory audit readiness",
  "AI governance documentation",
  "Consumer Duty compliance",
  "DORA resilience requirements",
  "EU AI Act readiness",
  "Board-level AI reporting",
];

const HOW_FOUND = [
  "LinkedIn",
  "Referral from a colleague",
  "Search",
  "The Adoption Gap newsletter",
  "Event or conference",
  "Other",
];

const formSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  jobRole: z.string().min(1, "Job role is required"),
  email: z.string().email("Please enter a valid work email"),
  phone: z.string().optional(),
  company: z.string().min(1, "Company name is required"),
  subSector: z.string().min(1, "Please select a sector"),
  challenges: z.array(z.string()).min(1, "Please select at least one challenge"),
  companySize: z.string().min(1, "Please select company size"),
  howFound: z.string().optional(),
  captchaAnswer: z.string().min(1, "Please answer the security question"),
});

type FormValues = z.infer<typeof formSchema>;

function generateChallenge() {
  const a = Math.floor(Math.random() * 9) + 1;
  const b = Math.floor(Math.random() * 9) + 1;
  const ops = ["+", "-", "×"] as const;
  const op = ops[Math.floor(Math.random() * ops.length)];
  let answer: number;
  if (op === "+") answer = a + b;
  else if (op === "-") answer = a - b;
  else answer = a * b;
  return { question: `${a} ${op} ${b}`, answer };
}

export default function BookDemoModal() {
  const { isOpen, closeDemoModal } = useDemoModal();
  const { toast } = useToast();

  const [challenge, setChallenge] = useState(() => generateChallenge());
  const [captchaError, setCaptchaError] = useState("");

  const refreshChallenge = useCallback(() => {
    setChallenge(generateChallenge());
    setCaptchaError("");
  }, []);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      jobRole: "",
      email: "",
      phone: "",
      company: "",
      subSector: "",
      challenges: [],
      companySize: "",
      howFound: "",
      captchaAnswer: "",
    },
  });

  useEffect(() => {
    if (isOpen) {
      form.reset();
      setChallenge(generateChallenge());
      setCaptchaError("");
    }
  }, [isOpen, form]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDemoModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeDemoModal]);

  const mutation = useMutation({
    mutationFn: (data: Omit<FormValues, "captchaAnswer">) =>
      apiRequest("POST", "/api/demo-request", data),
    onSuccess: () => {
      toast({
        title: "Request received",
        description: "We'll be in touch within one business day.",
      });
      closeDemoModal();
    },
    onError: () => {
      toast({
        title: "Something went wrong",
        description: "Please try again or email hello@buildmoat.co.uk",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (values: FormValues) => {
    const userAnswer = parseInt(values.captchaAnswer.trim(), 10);
    if (isNaN(userAnswer) || userAnswer !== challenge.answer) {
      setCaptchaError("Incorrect answer — please try again.");
      refreshChallenge();
      form.setValue("captchaAnswer", "");
      return;
    }
    setCaptchaError("");
    const { captchaAnswer: _, ...payload } = values;
    mutation.mutate(payload);
  };

  const watchedChallenges = form.watch("challenges");

  const toggleChallenge = (value: string) => {
    const current = form.getValues("challenges");
    if (current.includes(value)) {
      form.setValue("challenges", current.filter((c) => c !== value), { shouldValidate: true });
    } else {
      form.setValue("challenges", [...current, value], { shouldValidate: true });
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label="Book a Demo"
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={closeDemoModal}
        aria-hidden="true"
      />

      <div className="relative z-10 bg-background w-full max-w-2xl max-h-[90vh] overflow-y-auto mx-4 shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between p-8 pb-6 border-b border-foreground/10">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Book a Demo</h2>
            <p className="text-sm text-muted-foreground mt-1">
              We'll be in touch within one business day to confirm your session.
            </p>
          </div>
          <button
            onClick={closeDemoModal}
            className="text-muted-foreground hover:text-foreground transition-colors ml-4 mt-0.5 flex-shrink-0"
            aria-label="Close"
            data-testid="button-close-demo-modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="p-8 space-y-6">
          {/* Name row */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="demo-firstName">First name *</Label>
              <Input
                id="demo-firstName"
                placeholder="Jane"
                data-testid="input-demo-firstName"
                {...form.register("firstName")}
              />
              {form.formState.errors.firstName && (
                <p className="text-xs text-destructive">{form.formState.errors.firstName.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="demo-lastName">Last name *</Label>
              <Input
                id="demo-lastName"
                placeholder="Smith"
                data-testid="input-demo-lastName"
                {...form.register("lastName")}
              />
              {form.formState.errors.lastName && (
                <p className="text-xs text-destructive">{form.formState.errors.lastName.message}</p>
              )}
            </div>
          </div>

          {/* Job role */}
          <div className="space-y-1.5">
            <Label htmlFor="demo-jobRole">Job role *</Label>
            <Input
              id="demo-jobRole"
              placeholder="Chief Compliance Officer"
              data-testid="input-demo-jobRole"
              {...form.register("jobRole")}
            />
            {form.formState.errors.jobRole && (
              <p className="text-xs text-destructive">{form.formState.errors.jobRole.message}</p>
            )}
          </div>

          {/* Email + Phone */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="demo-email">Work email *</Label>
              <Input
                id="demo-email"
                type="email"
                placeholder="jane@yourfirm.com"
                data-testid="input-demo-email"
                {...form.register("email")}
              />
              {form.formState.errors.email && (
                <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="demo-phone">Phone <span className="text-muted-foreground">(optional)</span></Label>
              <Input
                id="demo-phone"
                type="tel"
                placeholder="+44 7700 900000"
                data-testid="input-demo-phone"
                {...form.register("phone")}
              />
            </div>
          </div>

          {/* Company + Sub-sector */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="demo-company">Company *</Label>
              <Input
                id="demo-company"
                placeholder="Your firm"
                data-testid="input-demo-company"
                {...form.register("company")}
              />
              {form.formState.errors.company && (
                <p className="text-xs text-destructive">{form.formState.errors.company.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label>Sector *</Label>
              <Select
                onValueChange={(v) => form.setValue("subSector", v, { shouldValidate: true })}
                value={form.watch("subSector")}
              >
                <SelectTrigger data-testid="select-demo-subSector">
                  <SelectValue placeholder="Select sector" />
                </SelectTrigger>
                <SelectContent>
                  {SUB_SECTORS.map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {form.formState.errors.subSector && (
                <p className="text-xs text-destructive">{form.formState.errors.subSector.message}</p>
              )}
            </div>
          </div>

          {/* Company size */}
          <div className="space-y-1.5">
            <Label>Company size *</Label>
            <Select
              onValueChange={(v) => form.setValue("companySize", v, { shouldValidate: true })}
              value={form.watch("companySize")}
            >
              <SelectTrigger data-testid="select-demo-companySize">
                <SelectValue placeholder="Select size" />
              </SelectTrigger>
              <SelectContent>
                {COMPANY_SIZES.map((s) => (
                  <SelectItem key={s} value={s}>{s} employees</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {form.formState.errors.companySize && (
              <p className="text-xs text-destructive">{form.formState.errors.companySize.message}</p>
            )}
          </div>

          {/* Challenges */}
          <div className="space-y-3">
            <Label>Key challenges <span className="text-muted-foreground text-xs">(select all that apply) *</span></Label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {CHALLENGES.map((c) => (
                <label
                  key={c}
                  className="flex items-start gap-2.5 cursor-pointer group"
                  data-testid={`checkbox-challenge-${c.replace(/\s+/g, "-").toLowerCase()}`}
                >
                  <Checkbox
                    checked={watchedChallenges.includes(c)}
                    onCheckedChange={() => toggleChallenge(c)}
                    className="mt-0.5 flex-shrink-0"
                  />
                  <span className="text-sm leading-tight">{c}</span>
                </label>
              ))}
            </div>
            {form.formState.errors.challenges && (
              <p className="text-xs text-destructive">{form.formState.errors.challenges.message}</p>
            )}
          </div>

          {/* How found */}
          <div className="space-y-1.5">
            <Label>How did you hear about us? <span className="text-muted-foreground">(optional)</span></Label>
            <Select
              onValueChange={(v) => form.setValue("howFound", v)}
              value={form.watch("howFound")}
            >
              <SelectTrigger data-testid="select-demo-howFound">
                <SelectValue placeholder="Select an option" />
              </SelectTrigger>
              <SelectContent>
                {HOW_FOUND.map((h) => (
                  <SelectItem key={h} value={h}>{h}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Math CAPTCHA */}
          <div className="space-y-1.5 pt-2 border-t border-foreground/10">
            <Label htmlFor="demo-captcha">
              Security check — what is <strong>{challenge.question}</strong>? *
            </Label>
            <div className="flex gap-2">
              <Input
                id="demo-captcha"
                type="number"
                inputMode="numeric"
                placeholder="Your answer"
                className="max-w-[160px]"
                data-testid="input-demo-captcha"
                {...form.register("captchaAnswer")}
              />
              <button
                type="button"
                onClick={refreshChallenge}
                className="text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground transition-colors"
                data-testid="button-refresh-captcha"
              >
                New question
              </button>
            </div>
            {(captchaError || form.formState.errors.captchaAnswer) && (
              <p className="text-xs text-destructive">
                {captchaError || form.formState.errors.captchaAnswer?.message}
              </p>
            )}
          </div>

          {/* Submit */}
          <div className="pt-2">
            <Button
              type="submit"
              className="w-full"
              disabled={mutation.isPending}
              data-testid="button-demo-submit"
            >
              {mutation.isPending ? "Sending…" : "Request Demo"}
            </Button>
            <p className="text-xs text-muted-foreground text-center mt-3">
              We never share your data. View our{" "}
              <a href="/privacy" className="underline underline-offset-2" target="_blank" rel="noopener noreferrer">
                Privacy Policy
              </a>
              .
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
