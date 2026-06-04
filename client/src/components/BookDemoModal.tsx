import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { X, CheckCircle, ArrowLeft } from "lucide-react";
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
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { useDemoModal } from "@/contexts/DemoModalContext";

const SUB_SECTORS = [
  "Bank", "Building Society", "Challenger Bank", "Consultancy",
  "Consumer Credit", "Credit Union", "Fintech", "Asset Manager",
  "Wealth Manager", "Insurance", "Mortgage", "Investment Platform",
  "Pensions", "Payments",
];

const COMPANY_SIZES = ["1–50", "51–200", "201–500", "501–1,000", "1,000+"];

const CHALLENGES = [
  "SM&CR accountability",
  "Consumer Duty compliance",
  "EU AI Act readiness",
  "AI Inventory and governance",
  "Other",
];

const HOW_FOUND = [
  "LinkedIn", "Referral from a colleague", "Search",
  "The Adoption Gap newsletter", "Event or conference", "Other",
];

const step1Schema = z.object({
  firstName: z.string().min(1, "Required"),
  lastName: z.string().min(1, "Required"),
  email: z.string().email("Please enter a valid work email"),
  jobRole: z.string().min(1, "Required"),
  company: z.string().min(1, "Required"),
  subSector: z.string().min(1, "Please select a sector"),
  companySize: z.string().min(1, "Please select company size"),
  phone: z.string().optional(),
});

const step2Schema = z.object({
  challenges: z.array(z.string()).min(1, "Please select at least one challenge"),
  howFound: z.string().optional(),
});

const fullSchema = step1Schema.merge(step2Schema);
type FormValues = z.infer<typeof fullSchema>;

export default function BookDemoModal() {
  const { isOpen, closeDemoModal } = useDemoModal();
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [step, setStep] = useState(1);
  const [step1Data, setStep1Data] = useState<z.infer<typeof step1Schema> | null>(null);
  const [selectedChallenges, setSelectedChallenges] = useState<string[]>([]);
  const [challengeError, setChallengeError] = useState("");

  const form = useForm<z.infer<typeof step1Schema>>({
    resolver: zodResolver(step1Schema),
    defaultValues: { firstName: "", lastName: "", email: "", jobRole: "", company: "", subSector: "", companySize: "", phone: "" },
  });

  const [howFound, setHowFound] = useState("");

  useEffect(() => {
    if (isOpen) {
      form.reset();
      setSubmitted(false);
      setStep(1);
      setStep1Data(null);
      setSelectedChallenges([]);
      setChallengeError("");
      setHowFound("");
    }
  }, [isOpen, form]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeDemoModal(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeDemoModal]);

  const mutation = useMutation({
    mutationFn: (payload: FormValues) => apiRequest("POST", "/api/demo-request", payload),
    onSuccess: () => setSubmitted(true),
    onError: () => toast({ title: "Something went wrong", description: "Please try again or email hello@buildmoat.co.uk", variant: "destructive" }),
  });

  const onStep1Submit = (values: z.infer<typeof step1Schema>) => {
    setStep1Data(values);
    setStep(2);
  };

  const toggleChallenge = (c: string) => {
    setSelectedChallenges((prev) =>
      prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]
    );
    setChallengeError("");
  };

  const onStep2Submit = () => {
    if (selectedChallenges.length === 0) {
      setChallengeError("Please select at least one challenge");
      return;
    }
    mutation.mutate({ ...step1Data!, challenges: selectedChallenges, howFound: howFound || undefined });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center" role="dialog" aria-modal="true" aria-label="Book a Demo">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={closeDemoModal} aria-hidden="true" />

      <div className="relative z-10 bg-background w-full max-w-lg max-h-[90vh] overflow-y-auto mx-4 shadow-2xl">

        {/* Header */}
        <div className="flex items-start justify-between p-6 pb-4 border-b border-foreground/10">
          <div>
            <h2 className="text-xl font-bold tracking-tight">Book a Demo</h2>
            {!submitted && (
              <p className="text-xs text-muted-foreground mt-0.5">
                {step === 1 ? "Step 1 of 2 — Your details" : "Step 2 of 2 — Your priorities"}
              </p>
            )}
          </div>
          <button onClick={closeDemoModal} className="text-muted-foreground hover:text-foreground transition-colors ml-4 flex-shrink-0" aria-label="Close" data-testid="button-close-demo-modal">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Success */}
        {submitted ? (
          <div className="p-8 flex flex-col items-center text-center gap-5" data-testid="demo-success">
            <CheckCircle className="w-12 h-12 text-foreground" strokeWidth={1.5} />
            <div className="space-y-1.5">
              <h3 className="text-lg font-bold">Request received</h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                Thank you. We'll be in touch within one business day to confirm your demo session.
              </p>
            </div>
            <Button onClick={closeDemoModal} data-testid="button-demo-success-close">Close</Button>
          </div>

        ) : step === 1 ? (
          /* ── Step 1 ── */
          <form onSubmit={form.handleSubmit(onStep1Submit)} className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label htmlFor="demo-firstName">First name *</Label>
                <Input id="demo-firstName" placeholder="Jane" data-testid="input-demo-firstName" {...form.register("firstName")} />
                {form.formState.errors.firstName && <p className="text-xs text-destructive">{form.formState.errors.firstName.message}</p>}
              </div>
              <div className="space-y-1">
                <Label htmlFor="demo-lastName">Last name *</Label>
                <Input id="demo-lastName" placeholder="Smith" data-testid="input-demo-lastName" {...form.register("lastName")} />
                {form.formState.errors.lastName && <p className="text-xs text-destructive">{form.formState.errors.lastName.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label htmlFor="demo-email">Work email *</Label>
                <Input id="demo-email" type="email" placeholder="jane@yourfirm.com" data-testid="input-demo-email" {...form.register("email")} />
                {form.formState.errors.email && <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>}
              </div>
              <div className="space-y-1">
                <Label htmlFor="demo-jobRole">Job role *</Label>
                <Input id="demo-jobRole" placeholder="Chief Compliance Officer" data-testid="input-demo-jobRole" {...form.register("jobRole")} />
                {form.formState.errors.jobRole && <p className="text-xs text-destructive">{form.formState.errors.jobRole.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label htmlFor="demo-company">Company *</Label>
                <Input id="demo-company" placeholder="Your firm" data-testid="input-demo-company" {...form.register("company")} />
                {form.formState.errors.company && <p className="text-xs text-destructive">{form.formState.errors.company.message}</p>}
              </div>
              <div className="space-y-1">
                <Label>Sector *</Label>
                <Select onValueChange={(v) => form.setValue("subSector", v, { shouldValidate: true })} value={form.watch("subSector")}>
                  <SelectTrigger data-testid="select-demo-subSector"><SelectValue placeholder="Select sector" /></SelectTrigger>
                  <SelectContent className="z-[200]">
                    {SUB_SECTORS.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
                {form.formState.errors.subSector && <p className="text-xs text-destructive">{form.formState.errors.subSector.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>Company size *</Label>
                <Select onValueChange={(v) => form.setValue("companySize", v, { shouldValidate: true })} value={form.watch("companySize")}>
                  <SelectTrigger data-testid="select-demo-companySize"><SelectValue placeholder="Select size" /></SelectTrigger>
                  <SelectContent className="z-[200]">
                    {COMPANY_SIZES.map((s) => <SelectItem key={s} value={s}>{s} employees</SelectItem>)}
                  </SelectContent>
                </Select>
                {form.formState.errors.companySize && <p className="text-xs text-destructive">{form.formState.errors.companySize.message}</p>}
              </div>
              <div className="space-y-1">
                <Label htmlFor="demo-phone">Phone <span className="text-muted-foreground">(optional)</span></Label>
                <Input id="demo-phone" type="tel" placeholder="+44 7700 900000" data-testid="input-demo-phone" {...form.register("phone")} />
              </div>
            </div>

            <div className="pt-1">
              <Button type="submit" className="w-full" data-testid="button-demo-next">Continue →</Button>
            </div>
          </form>

        ) : (
          /* ── Step 2 ── */
          <div className="p-6 space-y-5">
            {/* Challenges */}
            <div className="space-y-3">
              <Label className="text-base font-semibold">Key challenges *</Label>
              <p className="text-xs text-muted-foreground -mt-1">Select all that apply</p>
              <div className="flex flex-wrap gap-2">
                {CHALLENGES.map((c) => {
                  const selected = selectedChallenges.includes(c);
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => toggleChallenge(c)}
                      data-testid={`toggle-challenge-${c.replace(/\s+/g, "-").toLowerCase()}`}
                      className={`px-4 py-2 text-sm border transition-colors ${
                        selected
                          ? "bg-foreground text-background border-foreground"
                          : "bg-background text-foreground border-foreground/30 hover:border-foreground"
                      }`}
                    >
                      {c}
                    </button>
                  );
                })}
              </div>
              {challengeError && <p className="text-xs text-destructive">{challengeError}</p>}
            </div>

            {/* How found */}
            <div className="space-y-1.5">
              <Label>How did you hear about us? <span className="text-muted-foreground">(optional)</span></Label>
              <Select onValueChange={setHowFound} value={howFound}>
                <SelectTrigger data-testid="select-demo-howFound"><SelectValue placeholder="Select an option" /></SelectTrigger>
                <SelectContent className="z-[200]">
                  {HOW_FOUND.map((h) => <SelectItem key={h} value={h}>{h}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-1">
              <Button variant="outline" onClick={() => setStep(1)} className="flex items-center gap-1.5" data-testid="button-demo-back">
                <ArrowLeft className="w-3.5 h-3.5" /> Back
              </Button>
              <Button onClick={onStep2Submit} className="flex-1" disabled={mutation.isPending} data-testid="button-demo-submit">
                {mutation.isPending ? "Sending…" : "Request Demo"}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground text-center">
              We never share your data. View our{" "}
              <a href="/privacy" className="underline underline-offset-2" target="_blank" rel="noopener noreferrer">Privacy Policy</a>.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
