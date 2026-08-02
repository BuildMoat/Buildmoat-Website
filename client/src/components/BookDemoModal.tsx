import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { X, CheckCircle } from "lucide-react";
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

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string;
      reset: (widgetIdOrEl: string | HTMLElement) => void;
      remove: (widgetId: string) => void;
    };
  }
}

const SUB_SECTORS = [
  "Bank", "Building Society", "Challenger Bank", "Consultancy",
  "Consumer Credit", "Credit Union", "Fintech", "Asset Manager",
  "Wealth Manager", "Insurance", "Mortgage", "Investment Platform",
  "Pensions", "Payments",
];

const COMPANY_SIZES = ["1–50", "51–200", "201–500", "501–1,000", "1,000+"];

const HOW_FOUND = [
  "LinkedIn", "Referral from a colleague", "Search",
  "The Adoption Gap newsletter", "Event or conference", "Other",
];

const formSchema = z.object({
  firstName: z.string().min(1, "Required"),
  lastName: z.string().min(1, "Required"),
  email: z.string().email("Please enter a valid work email"),
  jobRole: z.string().min(1, "Required"),
  company: z.string().min(1, "Required"),
  subSector: z.string().optional(),
  companySize: z.string().optional(),
  phone: z.string().optional(),
  howFound: z.string().optional(),
  challenges: z.array(z.string()).optional().default([]),
});

type FormValues = z.infer<typeof formSchema>;

const CHALLENGE_OPTIONS = ["SM&CR", "Consumer Duty", "EU AI Act", "AI Inventory", "Other"];

const TURNSTILE_SITE_KEY =
  (import.meta.env.VITE_TURNSTILE_SITE_KEY as string) ||
  (import.meta.env.PROD ? "" : "1x00000000000000000000AA");

// When no site key is configured (e.g. production without Turnstile keys), skip the widget
const TURNSTILE_ENABLED = Boolean(TURNSTILE_SITE_KEY);

export default function BookDemoModal() {
  const { isOpen, closeDemoModal } = useDemoModal();
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string>("");
  const widgetRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "", lastName: "", email: "", jobRole: "",
      company: "", subSector: "", companySize: "", phone: "", howFound: "", challenges: [],
    },
  });

  // Load Turnstile script once (only when enabled)
  useEffect(() => {
    if (!TURNSTILE_ENABLED) return;
    const scriptId = "cf-turnstile-script";
    if (!document.getElementById(scriptId)) {
      const s = document.createElement("script");
      s.id = scriptId;
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      s.async = true;
      document.head.appendChild(s);
    }
  }, []);

  // Render / remove widget when modal opens or closes (only when enabled)
  useEffect(() => {
    if (!TURNSTILE_ENABLED) return;
    if (!isOpen) {
      if (widgetIdRef.current !== null && window.turnstile) {
        try { window.turnstile.remove(widgetIdRef.current); } catch (_) {}
        widgetIdRef.current = null;
      }
      setTurnstileToken("");
      return;
    }

    const render = () => {
      if (!window.turnstile || !widgetRef.current || widgetIdRef.current !== null) return;
      widgetIdRef.current = window.turnstile.render(widgetRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        callback: (token: string) => setTurnstileToken(token),
        "expired-callback": () => setTurnstileToken(""),
        "error-callback": () => setTurnstileToken(""),
      });
    };

    if (window.turnstile) {
      render();
    } else {
      const timer = setInterval(() => {
        if (window.turnstile) { render(); clearInterval(timer); }
      }, 150);
      return () => clearInterval(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      form.reset();
      setSubmitted(false);
    }
  }, [isOpen, form]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeDemoModal(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeDemoModal]);

  const mutation = useMutation({
    mutationFn: (payload: FormValues) =>
      apiRequest("POST", "/api/demo-request", { ...payload, cfTurnstileToken: turnstileToken }),
    onSuccess: () => setSubmitted(true),
    onError: () => toast({
      title: "Something went wrong",
      description: "Please try again or email hello@buildmoat.co.uk",
      variant: "destructive",
    }),
  });

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label="Request a Demo"
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={closeDemoModal}
        aria-hidden="true"
      />

      <div className="relative z-10 bg-background w-full max-w-lg mx-4 shadow-2xl max-h-[90vh] overflow-y-auto">

        {/* Header */}
        <div className="flex items-start justify-between p-6 pb-4 border-b border-foreground/10">
          <div>
            <h2 className="text-xl font-bold tracking-tight">Request a Demo</h2>
            {!submitted && (
              <p className="text-xs text-muted-foreground mt-0.5">
                We'll confirm your session within one business day.
              </p>
            )}
          </div>
          <button
            onClick={closeDemoModal}
            className="text-muted-foreground hover:text-foreground transition-colors ml-4 flex-shrink-0"
            aria-label="Close"
            data-testid="button-close-demo-modal"
          >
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

        ) : (
          <form onSubmit={form.handleSubmit((v) => mutation.mutate(v))} className="p-6 space-y-4">

            {/* Row 1: Name */}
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

            {/* Row 2: Email + Job role */}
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

            {/* Row 3: Company + Sector */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label htmlFor="demo-company">Company *</Label>
                <Input id="demo-company" placeholder="Your firm" data-testid="input-demo-company" {...form.register("company")} />
                {form.formState.errors.company && <p className="text-xs text-destructive">{form.formState.errors.company.message}</p>}
              </div>
              <div className="space-y-1">
                <Label>Sector <span className="text-muted-foreground">(optional)</span></Label>
                <Select
                  onValueChange={(v) => form.setValue("subSector", v, { shouldValidate: true })}
                  value={form.watch("subSector")}
                >
                  <SelectTrigger data-testid="select-demo-subSector">
                    <SelectValue placeholder="Select sector" />
                  </SelectTrigger>
                  <SelectContent className="z-[200]">
                    {SUB_SECTORS.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
                {form.formState.errors.subSector && <p className="text-xs text-destructive">{form.formState.errors.subSector.message}</p>}
              </div>
            </div>

            {/* Row 4: Company size + Phone */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>Company size <span className="text-muted-foreground">(optional)</span></Label>
                <Select
                  onValueChange={(v) => form.setValue("companySize", v, { shouldValidate: true })}
                  value={form.watch("companySize")}
                >
                  <SelectTrigger data-testid="select-demo-companySize">
                    <SelectValue placeholder="Select size" />
                  </SelectTrigger>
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

            {/* How found */}
            <div className="space-y-1">
              <Label>How did you hear about us? <span className="text-muted-foreground">(optional)</span></Label>
              <Select
                onValueChange={(v) => form.setValue("howFound", v)}
                value={form.watch("howFound")}
              >
                <SelectTrigger data-testid="select-demo-howFound">
                  <SelectValue placeholder="Select an option" />
                </SelectTrigger>
                <SelectContent className="z-[200]">
                  {HOW_FOUND.map((h) => <SelectItem key={h} value={h}>{h}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            {/* Main challenges */}
            <div className="space-y-2">
              <Label>
                Main challenges <span className="text-destructive">*</span>
              </Label>
              <div className="grid grid-cols-2 gap-2">
                {CHALLENGE_OPTIONS.map((option) => {
                  const current = form.watch("challenges");
                  const checked = current.includes(option);
                  return (
                    <label
                      key={option}
                      className="flex items-center gap-2 text-sm cursor-pointer"
                      data-testid={`checkbox-challenge-${option.replace(/[^a-z0-9]/gi, "-").toLowerCase()}`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(e) => {
                          const vals = form.getValues("challenges");
                          form.setValue(
                            "challenges",
                            e.target.checked ? [...vals, option] : vals.filter((c) => c !== option),
                            { shouldValidate: true }
                          );
                        }}
                        className="rounded border-border"
                      />
                      {option}
                    </label>
                  );
                })}
              </div>
              {form.formState.errors.challenges && (
                <p className="text-xs text-destructive">{form.formState.errors.challenges.message}</p>
              )}
            </div>

            {/* Cloudflare Turnstile (only shown when configured) */}
            {TURNSTILE_ENABLED && (
              <div className="flex justify-center pt-1">
                <div ref={widgetRef} data-testid="turnstile-widget" />
              </div>
            )}

            {/* Submit */}
            <div className="pt-1">
              <Button
                type="submit"
                className="w-full"
                disabled={mutation.isPending || (TURNSTILE_ENABLED && !turnstileToken)}
                data-testid="button-demo-submit"
              >
                {mutation.isPending ? "Sending…" : "Request an AI Accountability Diagnostic"}
              </Button>
              <p className="text-xs text-muted-foreground text-center mt-3">
                We never share your data. View our{" "}
                <a href="/privacy" className="underline underline-offset-2" target="_blank" rel="noopener noreferrer">
                  Privacy Policy
                </a>.
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
