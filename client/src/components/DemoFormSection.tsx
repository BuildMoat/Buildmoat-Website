import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { CheckCircle } from "lucide-react";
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

const CHALLENGE_OPTIONS = ["SM&CR", "Consumer Duty", "EU AI Act", "AI Inventory", "Other"];

const formSchema = z.object({
  firstName: z.string().min(1, "Required"),
  lastName: z.string().min(1, "Required"),
  email: z.string().email("Please enter a valid work email"),
  jobRole: z.string().min(1, "Required"),
  company: z.string().min(1, "Required"),
  subSector: z.string().min(1, "Please select a sector"),
  companySize: z.string().min(1, "Please select company size"),
  phone: z.string().optional(),
  howFound: z.string().optional(),
  challenges: z.array(z.string()).optional().default([]),
});

type FormValues = z.infer<typeof formSchema>;

export default function DemoFormSection() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "", lastName: "", email: "", jobRole: "",
      company: "", subSector: "", companySize: "", phone: "", howFound: "", challenges: [],
    },
  });

  const mutation = useMutation({
    mutationFn: (payload: FormValues) =>
      apiRequest("POST", "/api/demo-request", { ...payload, cfTurnstileToken: "" }),
    onSuccess: () => setSubmitted(true),
    onError: () => toast({
      title: "Something went wrong",
      description: "Please try again or email hello@buildmoat.co.uk",
      variant: "destructive",
    }),
  });

  return (
    <section id="demo-form" className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Left: copy */}
          <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold leading-[1.15] tracking-tight">
              Prove it for one decision.
            </h2>
            <div className="space-y-6 text-background/70 text-lg leading-relaxed">
              <p>
                Pick a single AI-assisted decision from last month. Who set the constraints it operated under, who reviewed the output, and what record exists that was written at the time?
              </p>
              <p>
                If answering that involves reconstructing anything, the reconstruction is the finding.
              </p>
              <p>
                Tell us what you would be able to produce. We will be straight with you about what it covers.
              </p>
            </div>
          </div>

          {/* Right: form */}
          <div>
            {submitted ? (
              <div className="flex flex-col items-center text-center gap-6 py-12">
                <CheckCircle className="w-12 h-12 text-background" strokeWidth={1.5} />
                <div className="space-y-2">
                  <h3 className="text-xl font-bold">Request received</h3>
                  <p className="text-background/70 text-base leading-relaxed max-w-xs">
                    Thank you. We'll be in touch within one business day to confirm your demo session.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={form.handleSubmit((v) => mutation.mutate(v))} className="space-y-4">

                {/* Row 1: Name */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="sf-firstName" className="text-background/80 text-sm">First name *</Label>
                    <Input
                      id="sf-firstName"
                      placeholder="Jane"
                      className="bg-background/10 border-background/20 text-background placeholder:text-background/30 focus:border-background/50"
                      {...form.register("firstName")}
                    />
                    {form.formState.errors.firstName && (
                      <p className="text-xs text-red-300">{form.formState.errors.firstName.message}</p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="sf-lastName" className="text-background/80 text-sm">Last name *</Label>
                    <Input
                      id="sf-lastName"
                      placeholder="Smith"
                      className="bg-background/10 border-background/20 text-background placeholder:text-background/30 focus:border-background/50"
                      {...form.register("lastName")}
                    />
                    {form.formState.errors.lastName && (
                      <p className="text-xs text-red-300">{form.formState.errors.lastName.message}</p>
                    )}
                  </div>
                </div>

                {/* Row 2: Email + Job role */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="sf-email" className="text-background/80 text-sm">Work email *</Label>
                    <Input
                      id="sf-email"
                      type="email"
                      placeholder="jane@yourfirm.com"
                      className="bg-background/10 border-background/20 text-background placeholder:text-background/30 focus:border-background/50"
                      {...form.register("email")}
                    />
                    {form.formState.errors.email && (
                      <p className="text-xs text-red-300">{form.formState.errors.email.message}</p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="sf-jobRole" className="text-background/80 text-sm">Job role *</Label>
                    <Input
                      id="sf-jobRole"
                      placeholder="Chief Compliance Officer"
                      className="bg-background/10 border-background/20 text-background placeholder:text-background/30 focus:border-background/50"
                      {...form.register("jobRole")}
                    />
                    {form.formState.errors.jobRole && (
                      <p className="text-xs text-red-300">{form.formState.errors.jobRole.message}</p>
                    )}
                  </div>
                </div>

                {/* Row 3: Company + Sector */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="sf-company" className="text-background/80 text-sm">Company *</Label>
                    <Input
                      id="sf-company"
                      placeholder="Your firm"
                      className="bg-background/10 border-background/20 text-background placeholder:text-background/30 focus:border-background/50"
                      {...form.register("company")}
                    />
                    {form.formState.errors.company && (
                      <p className="text-xs text-red-300">{form.formState.errors.company.message}</p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-background/80 text-sm">Sector *</Label>
                    <Select
                      onValueChange={(v) => form.setValue("subSector", v, { shouldValidate: true })}
                      value={form.watch("subSector")}
                    >
                      <SelectTrigger className="bg-background/10 border-background/20 text-background data-[placeholder]:text-background/30">
                        <SelectValue placeholder="Select sector" />
                      </SelectTrigger>
                      <SelectContent>
                        {SUB_SECTORS.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    {form.formState.errors.subSector && (
                      <p className="text-xs text-red-300">{form.formState.errors.subSector.message}</p>
                    )}
                  </div>
                </div>

                {/* Row 4: Company size + Phone */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-background/80 text-sm">Company size *</Label>
                    <Select
                      onValueChange={(v) => form.setValue("companySize", v, { shouldValidate: true })}
                      value={form.watch("companySize")}
                    >
                      <SelectTrigger className="bg-background/10 border-background/20 text-background data-[placeholder]:text-background/30">
                        <SelectValue placeholder="Select size" />
                      </SelectTrigger>
                      <SelectContent>
                        {COMPANY_SIZES.map((s) => <SelectItem key={s} value={s}>{s} employees</SelectItem>)}
                      </SelectContent>
                    </Select>
                    {form.formState.errors.companySize && (
                      <p className="text-xs text-red-300">{form.formState.errors.companySize.message}</p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="sf-phone" className="text-background/80 text-sm">
                      Phone <span className="text-background/40">(optional)</span>
                    </Label>
                    <Input
                      id="sf-phone"
                      type="tel"
                      placeholder="+44 7700 900000"
                      className="bg-background/10 border-background/20 text-background placeholder:text-background/30 focus:border-background/50"
                      {...form.register("phone")}
                    />
                  </div>
                </div>

                {/* How found */}
                <div className="space-y-1.5">
                  <Label className="text-background/80 text-sm">
                    How did you hear about us? <span className="text-background/40">(optional)</span>
                  </Label>
                  <Select
                    onValueChange={(v) => form.setValue("howFound", v)}
                    value={form.watch("howFound")}
                  >
                    <SelectTrigger className="bg-background/10 border-background/20 text-background data-[placeholder]:text-background/30">
                      <SelectValue placeholder="Select an option" />
                    </SelectTrigger>
                    <SelectContent>
                      {HOW_FOUND.map((h) => <SelectItem key={h} value={h}>{h}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                {/* Main challenges */}
                <div className="space-y-2">
                  <Label className="text-background/80 text-sm">
                    Main challenges <span className="text-background/40">(optional)</span>
                  </Label>
                  <div className="grid grid-cols-2 gap-2">
                    {CHALLENGE_OPTIONS.map((option) => {
                      const current = form.watch("challenges") ?? [];
                      const checked = current.includes(option);
                      return (
                        <label
                          key={option}
                          className="flex items-center gap-2 text-sm cursor-pointer text-background/70 hover:text-background transition-colors"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={(e) => {
                              const vals = form.getValues("challenges") ?? [];
                              form.setValue(
                                "challenges",
                                e.target.checked ? [...vals, option] : vals.filter((c) => c !== option),
                                { shouldValidate: true }
                              );
                            }}
                            className="rounded border-background/30 bg-background/10 accent-background"
                          />
                          {option}
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Submit */}
                <div className="pt-2">
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-background text-foreground hover:bg-background/90 font-medium"
                    disabled={mutation.isPending}
                  >
                    {mutation.isPending ? "Sending…" : "Request Demo"}
                  </Button>
                  <p className="text-xs text-background/40 text-center mt-3">
                    We never share your data. View our{" "}
                    <a href="/privacy" className="underline underline-offset-2 hover:text-background/70" target="_blank" rel="noopener noreferrer">
                      Privacy Policy
                    </a>.
                  </p>
                </div>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
