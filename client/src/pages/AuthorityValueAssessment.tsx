import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight, Check, ChevronRight, LoaderCircle } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
import {
  AUTHORITY_ASSESSMENT_PRIVACY_VERSION,
  SMF_REFERENCE,
  type AuthorityAssessmentResult,
  type DimensionStatus,
} from "@shared/authorityValueAssessment";
import {
  assessmentSections,
  getWorkflowLabel,
  type AssessmentField,
} from "@/components/assessment/assessmentQuestions";

type Answers = Record<string, unknown>;
type Phase = "landing" | "questionnaire" | "contact" | "results";
type ContactForm = typeof EMPTY_CONTACT;
const DRAFT_KEY = "buildmoat-authority-assessment-draft";

const EMPTY_CONTACT = {
  firstName: "",
  lastName: "",
  organisationName: "",
  jobTitle: "",
  email: "",
  country: "",
  telephone: "",
  website: "",
  additionalComments: "",
  marketingConsent: false,
};

function readDraft() {
  if (typeof window === "undefined") return null;
  try {
    const saved = sessionStorage.getItem(DRAFT_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

async function readJsonResponse(response: Response) {
  const body = await response.text();
  if (!body.trim()) {
    throw new Error(`The assessment service returned an empty response (HTTP ${response.status}). Please try again.`);
  }
  try {
    return JSON.parse(body);
  } catch {
    throw new Error(`The assessment service returned an unreadable response (HTTP ${response.status}). Please try again.`);
  }
}

const smfOptions = [
  ...SMF_REFERENCE.map((item) => ({
    value: item.code,
    label: `${item.code === "other" ? "Other SMF" : item.code} – ${item.name}`,
  })),
  { value: "no-smf", label: "I do not hold an SMF" },
  { value: "unsure", label: "Unsure" },
  { value: "not-applicable", label: "Not applicable" },
  { value: "prefer-not-to-say", label: "Prefer not to say" },
];

const accountableFunctionOptions = [
  ...SMF_REFERENCE.map((item) => ({
    value: item.code,
    label: `${item.code === "other" ? "Other SMF" : item.code} – ${item.name}`,
  })),
  { value: "multiple", label: "Multiple relevant functions" },
  { value: "not-determined", label: "Not yet determined" },
  { value: "unsure", label: "Unsure" },
];

function isFieldVisible(field: AssessmentField, answers: Answers) {
  return !field.showWhen || field.showWhen(answers);
}

function hasFieldValue(field: AssessmentField, answers: Answers) {
  const current = answers[field.key];
  if (field.type === "multi") return Array.isArray(current) && current.length > 0;
  return typeof current === "string" && current.trim().length > 0;
}

function fieldLabel(field: AssessmentField, answers: Answers) {
  if (field.key === "accountabilityStatus" && answers.regulatoryStatus === "not-regulated") {
    return "Has the relevant accountable executive been identified for this business activity?";
  }
  return field.label;
}

function statusStyle(status: DimensionStatus) {
  if (status === "green") return "border-[#769455]/35 bg-[#e5eddb] text-[#33472a]";
  if (status === "amber") return "border-[#ad8a3d]/35 bg-[#f3ead7] text-[#654f26]";
  if (status === "red") return "border-[#a64e43]/30 bg-[#f2dfdc] text-[#74372f]";
  if (status === "not_applicable") return "border-[#7b827b]/25 bg-[#eceee9] text-[#555e56]";
  return "border-[#818b98]/25 bg-[#e8ebef] text-[#4f5c6b]";
}

export default function AuthorityValueAssessment() {
  const [phase, setPhase] = useState<Phase>(() => readDraft()?.phase ?? "landing");
  const [sectionIndex, setSectionIndex] = useState<number>(() => readDraft()?.sectionIndex ?? 0);
  const [answers, setAnswers] = useState<Answers>(() => readDraft()?.answers ?? {});
  const [contact, setContact] = useState<ContactForm>(() => ({ ...EMPTY_CONTACT, ...readDraft()?.contact }));
  const [result, setResult] = useState<AuthorityAssessmentResult | null>(null);
  const [assessmentId, setAssessmentId] = useState("");
  const [accessToken, setAccessToken] = useState("");
  const [emailStatus, setEmailStatus] = useState<"sent" | "failed" | "pending">("pending");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [formError, setFormError] = useState("");
  const submissionKeyRef = useRef("");

  useEffect(() => {
    if (phase === "results") {
      sessionStorage.removeItem(DRAFT_KEY);
      return;
    }
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ phase, sectionIndex, answers, contact }));
  }, [phase, sectionIndex, answers, contact]);

  useEffect(() => {
    trackEvent("authority_assessment_landing_viewed", "assessment", "landing");
  }, []);

  const currentSection = assessmentSections[sectionIndex];
  const visibleFields = useMemo(
    () => currentSection?.fields.filter((field) => isFieldVisible(field, answers)) ?? [],
    [currentSection, answers],
  );

  function updateAnswer(key: string, nextValue: string | string[]) {
    setAnswers((previous) => {
      const next = { ...previous };
      if (Array.isArray(nextValue)) {
        next[key] = nextValue;
      } else {
        next[key] = nextValue;
      }
      if (key === "regulatoryStatus" && nextValue !== "regulated-uk") {
        delete next.participantSmf;
        delete next.accountableFunction;
      }
      if (key === "accountabilityStatus" && nextValue !== "identified") {
        delete next.accountableFunction;
      }
      if (key === "hasExecutionInterface" && nextValue !== "yes") {
        delete next.executionInterface;
      }
      if (key === "enforcesAuthorityBeforeExecution" && !["yes", "partial"].includes(String(nextValue))) {
        delete next.enforcementCoverage;
      }
      if (key === "executionModel" && nextValue === "unknown") {
        next.executionInterface = "";
      }
      return next;
    });
  }

  function updateMulti(field: AssessmentField, item: string, checked: boolean) {
    const current = Array.isArray(answers[field.key]) ? (answers[field.key] as string[]) : [];
    const exclusive = field.key === "evidence"
      ? ["cannot-reconstruct", "unsure", "not-deployed"]
      : field.key === "outcomes"
        ? ["not-established"]
        : field.key === "controls"
          ? ["none", "unsure"]
          : [];

    let next: string[];
    if (checked && exclusive.includes(item)) {
      next = [item];
    } else if (checked) {
      next = [...current.filter((value) => !exclusive.includes(value)), item];
    } else {
      next = current.filter((value) => value !== item);
    }
    updateAnswer(field.key, next);
  }

  function validateFields(fields: AssessmentField[]) {
    const missing = fields.find((field) => field.required && isFieldVisible(field, answers) && !hasFieldValue(field, answers));
    if (missing) {
      setFormError(`Please answer: ${fieldLabel(missing, answers)}`);
      return false;
    }
    if (fields.some((field) => field.key === "action" && String(answers.action ?? "").trim().length < 5)) {
      setFormError("Please describe the proposed business action in at least five characters.");
      return false;
    }
    setFormError("");
    return true;
  }

  function continueQuestionnaire() {
    if (!validateFields(visibleFields)) return;
    trackEvent("authority_assessment_section_completed", "assessment", `section_${sectionIndex + 1}`);
    if (sectionIndex < assessmentSections.length - 1) {
      setSectionIndex((current) => current + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setPhase("contact");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function updateContact(key: string, value: string | boolean) {
    setContact((previous) => ({ ...previous, [key]: value }));
  }

  async function submitAssessment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    setIsSubmitting(true);
    if (!submissionKeyRef.current) submissionKeyRef.current = crypto.randomUUID();

    try {
      const response = await fetch("/api/authority-value-assessments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          answers,
          contact,
          submissionKey: submissionKeyRef.current,
          privacyNoticeVersion: AUTHORITY_ASSESSMENT_PRIVACY_VERSION,
        }),
      });
      const data = await readJsonResponse(response);
      if (!response.ok) throw new Error(data.error || "We could not prepare your assessment. Please try again.");

      setResult(data.result);
      setAssessmentId(data.assessmentId);
      setAccessToken(data.accessToken);
      setEmailStatus(data.emailStatus);
      setPhase("results");
      trackEvent("authority_assessment_completed", "assessment", "results_ready");
      trackEvent(`authority_assessment_report_${data.emailStatus}`, "assessment", "email_delivery");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "We could not prepare your assessment. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function resendReport() {
    if (!assessmentId || !accessToken) return;
    setIsResending(true);
    setFormError("");
    try {
      const response = await fetch(`/api/authority-value-assessments/${assessmentId}/resend`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accessToken }),
      });
      const data = await readJsonResponse(response);
      if (!response.ok) throw new Error(data.error || "The report could not be resent. Please try again.");
      setEmailStatus(data.emailStatus);
      trackEvent(`authority_assessment_report_${data.emailStatus}`, "assessment", "email_resend");
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "The report could not be resent. Please try again.");
    } finally {
      setIsResending(false);
    }
  }

  function assessAnotherWorkflow() {
    setAnswers({});
    setContact({ ...EMPTY_CONTACT });
    setResult(null);
    setAssessmentId("");
    setAccessToken("");
    setEmailStatus("pending");
    setSectionIndex(0);
    submissionKeyRef.current = "";
    setFormError("");
    setPhase("questionnaire");
    trackEvent("authority_assessment_another_workflow", "assessment", "start_again");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const progress = phase === "questionnaire"
    ? Math.round(((sectionIndex + 1) / (assessmentSections.length + 1)) * 100)
    : phase === "contact"
      ? 100
      : 0;

  const content = (() => {
    if (phase === "landing") {
      return (
        <main>
          <section className="relative overflow-hidden bg-[#202622] px-5 pb-20 pt-32 text-[#f3f4ef] sm:px-8 md:pb-28 md:pt-40 lg:px-14">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_10%,rgba(196,230,108,.12),transparent_40%)]" aria-hidden="true" />
            <div className="relative mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
              <div>
                <p className="mb-7 font-mono text-[10px] uppercase tracking-[.2em] text-[#c4e66c]/75">AI Authority &amp; Value Assessment</p>
                <h1 className="max-w-4xl text-[clamp(3rem,6vw,6rem)] font-semibold leading-[.95] tracking-[-.06em]">
                  How much more could your AI agents do?
                </h1>
                <p className="mt-7 max-w-2xl text-base leading-7 text-white/70 md:text-lg md:leading-8">
                  Discover what is limiting your institution&apos;s ability to delegate greater business authority to AI agents, unlock commercial value and retain effective institutional accountability.
                </p>
                <Button
                  type="button"
                  onClick={() => {
                    setPhase("questionnaire");
                    trackEvent("authority_assessment_cta_clicked", "assessment", "landing_start");
                    trackEvent("authority_assessment_started", "assessment", "start_button");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="mt-8 min-h-12 rounded-none bg-[#c4e66c] px-6 text-sm font-semibold text-[#202622] hover:bg-[#d4ef8c]"
                  data-testid="button-start-authority-assessment"
                >
                  Start your free assessment <ArrowRight className="ml-3 h-4 w-4" />
                </Button>
                <p className="mt-5 font-mono text-[9px] uppercase tracking-[.14em] text-white/45">
                  About 5 minutes · Free · Personalised findings · Regulated financial services
                </p>
                <p className="mt-3 max-w-lg text-xs leading-5 text-white/45">Your answers are kept in this browser session until you complete the assessment or close the tab. Do not include customer-identifying or confidential case information.</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {[
                  "Identify opportunities for greater AI autonomy.",
                  "Understand authority and control gaps.",
                  "Assess readiness to move beyond AI pilots.",
                  "See how leaders can establish, enforce and evidence delegated authority.",
                ].map((benefit) => (
                  <div key={benefit} className="flex gap-4 border-t border-white/15 py-4">
                    <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#c4e66c]" />
                    <p className="text-sm leading-6 text-white/75">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      );
    }

    if (phase === "questionnaire") {
      return (
        <main className="min-h-[75vh] bg-[#f3f4ef] px-5 py-28 sm:px-8 md:py-36 lg:px-14">
          <div className="mx-auto max-w-4xl">
            <div className="mb-10">
              <div className="mb-3 flex items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[.16em] text-[#6d756e]">
                <span>Section {sectionIndex + 1} of {assessmentSections.length}</span>
                <span>{progress}%</span>
              </div>
              <div className="h-1 bg-[#d7dcd3]">
                <div className="h-full bg-[#7b9259] transition-all duration-300" style={{ width: `${progress}%` }} />
              </div>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[.2em] text-[#7b9259]">AI Authority &amp; Value Assessment</p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-[-.05em] text-[#202622] md:text-5xl">{currentSection.title}</h1>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-[#616a62]">{currentSection.intro}</p>

            <div className="mt-9 space-y-7">
              {visibleFields.map((field) => {
                const fieldOptions = field.key === "participantSmf"
                  ? smfOptions
                  : field.key === "accountableFunction"
                    ? accountableFunctionOptions
                    : field.options ?? [];
                const fieldValue = answers[field.key];
                return (
                  <fieldset key={field.key} className="border border-[#d8dcd4] bg-white/55 p-5 sm:p-6">
                    <legend className="sr-only">{fieldLabel(field, answers)}</legend>
                    <Label htmlFor={field.type === "text" || field.type === "number" ? field.key : undefined} className="text-sm font-semibold leading-6 text-[#252b25]">
                      {fieldLabel(field, answers)}{field.required && <span className="ml-1 text-[#8d5e50]">*</span>}
                    </Label>
                    {field.helper && <p id={`${field.key}-helper`} className="mt-2 text-xs leading-5 text-[#687169]">{typeof field.helper === "function" ? field.helper(answers) : field.helper}</p>}

                    {field.type === "single" && (
                      <div className="mt-4 grid gap-2 sm:grid-cols-2">
                        {fieldOptions.map((option) => (
                          <label
                            key={option.value}
                            className={`flex min-h-11 cursor-pointer items-start gap-3 border px-3 py-3 text-sm leading-5 transition-colors ${fieldValue === option.value ? "border-[#7b9259] bg-[#edf2e5]" : "border-[#d8dcd4] bg-white hover:border-[#9ba695]"}`}
                          >
                            <input
                              type="radio"
                              name={field.key}
                              value={option.value}
                              checked={fieldValue === option.value}
                              onChange={(event) => updateAnswer(field.key, event.target.value)}
                              className="mt-0.5 accent-[#728a50]"
                            />
                            <span>{option.label}</span>
                          </label>
                        ))}
                      </div>
                    )}

                    {field.type === "multi" && (
                      <div className="mt-4 grid gap-2 sm:grid-cols-2">
                        {fieldOptions.map((option) => (
                          <label
                            key={option.value}
                            className={`flex min-h-11 cursor-pointer items-start gap-3 border px-3 py-3 text-sm leading-5 transition-colors ${Array.isArray(fieldValue) && fieldValue.includes(option.value) ? "border-[#7b9259] bg-[#edf2e5]" : "border-[#d8dcd4] bg-white hover:border-[#9ba695]"}`}
                          >
                            <input
                              type="checkbox"
                              checked={Array.isArray(fieldValue) && fieldValue.includes(option.value)}
                              onChange={(event) => updateMulti(field, option.value, event.target.checked)}
                              className="mt-0.5 accent-[#728a50]"
                            />
                            <span>{option.label}</span>
                          </label>
                        ))}
                      </div>
                    )}

                    {(field.type === "text" || field.type === "number") && (
                      <Input
                        id={field.key}
                        type={field.type}
                        min={field.type === "number" ? 0 : undefined}
                        max={field.type === "number" && field.key === "targetImprovement" ? 100 : undefined}
                        maxLength={field.maxLength}
                        value={String(fieldValue ?? "")}
                        onChange={(event) => updateAnswer(field.key, event.target.value)}
                        placeholder={field.placeholder}
                        className="mt-4 max-w-xl rounded-none border-[#cbd1c8] bg-white"
                        aria-describedby={field.helper ? `${field.key}-helper` : undefined}
                      />
                    )}

                    {field.type === "textarea" && (
                      <Textarea
                        id={field.key}
                        maxLength={field.maxLength}
                        value={String(fieldValue ?? "")}
                        onChange={(event) => updateAnswer(field.key, event.target.value)}
                        placeholder={field.placeholder}
                        rows={4}
                        className="mt-4 rounded-none border-[#cbd1c8] bg-white"
                      />
                    )}
                  </fieldset>
                );
              })}
            </div>

            {formError && <p role="alert" className="mt-5 border-l-2 border-[#a64e43] bg-[#f2dfdc] px-4 py-3 text-sm text-[#74372f]">{formError}</p>}
            <div className="mt-8 flex flex-col-reverse justify-between gap-3 sm:flex-row">
              <Button
                type="button"
                variant="outline"
                onClick={() => sectionIndex === 0 ? setPhase("landing") : setSectionIndex((current) => current - 1)}
                className="min-h-11 rounded-none border-[#b8c0b5] text-[#303830]"
              >
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              <Button type="button" onClick={continueQuestionnaire} className="min-h-11 rounded-none bg-[#202622] px-6 text-white hover:bg-[#354039]">
                {sectionIndex === assessmentSections.length - 1 ? "Continue to your results" : "Continue"} <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </main>
      );
    }

    if (phase === "contact") {
      return (
        <main className="min-h-[75vh] bg-[#f3f4ef] px-5 py-28 sm:px-8 md:py-36 lg:px-14">
          <div className="mx-auto max-w-3xl">
            <div className="mb-10">
              <div className="mb-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[.16em] text-[#6d756e]">
                <span>Your assessment is ready</span><span>Final step</span>
              </div>
              <div className="h-1 bg-[#7b9259]" />
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[.2em] text-[#7b9259]">Personalised results</p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-[-.05em] text-[#202622] md:text-5xl">Your assessment is ready.</h1>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-[#616a62]">
              Complete your organisation details to view your findings and receive an emailed copy with recommended next steps.
            </p>
            <form onSubmit={submitAssessment} className="mt-8 space-y-6 border border-[#d8dcd4] bg-white/55 p-5 sm:p-7">
              <div className="grid gap-5 sm:grid-cols-2">
                <div><Label htmlFor="assessment-first-name">First name *</Label><Input id="assessment-first-name" required maxLength={100} value={contact.firstName} onChange={(event) => updateContact("firstName", event.target.value)} className="mt-2 rounded-none bg-white" /></div>
                <div><Label htmlFor="assessment-last-name">Last name *</Label><Input id="assessment-last-name" required maxLength={100} value={contact.lastName} onChange={(event) => updateContact("lastName", event.target.value)} className="mt-2 rounded-none bg-white" /></div>
                <div><Label htmlFor="assessment-organisation">Organisation *</Label><Input id="assessment-organisation" required maxLength={200} value={contact.organisationName} onChange={(event) => updateContact("organisationName", event.target.value)} className="mt-2 rounded-none bg-white" /></div>
                <div><Label htmlFor="assessment-job-title">Job title *</Label><Input id="assessment-job-title" required maxLength={150} value={contact.jobTitle} onChange={(event) => updateContact("jobTitle", event.target.value)} className="mt-2 rounded-none bg-white" /></div>
                <div><Label htmlFor="assessment-email">Work email *</Label><Input id="assessment-email" type="email" required maxLength={254} value={contact.email} onChange={(event) => updateContact("email", event.target.value)} className="mt-2 rounded-none bg-white" /></div>
                <div>
                  <Label htmlFor="assessment-country">Country of operation *</Label>
                  <Input id="assessment-country" required maxLength={100} placeholder="For example, United Kingdom" value={contact.country} onChange={(event) => updateContact("country", event.target.value)} className="mt-2 rounded-none bg-white" />
                </div>
                <div><Label htmlFor="assessment-phone">Telephone (optional)</Label><Input id="assessment-phone" type="tel" maxLength={40} value={contact.telephone} onChange={(event) => updateContact("telephone", event.target.value)} className="mt-2 rounded-none bg-white" /></div>
                <div><Label htmlFor="assessment-website">Organisation website (optional)</Label><Input id="assessment-website" type="url" maxLength={300} placeholder="https://" value={contact.website} onChange={(event) => updateContact("website", event.target.value)} className="mt-2 rounded-none bg-white" /></div>
              </div>
              <div>
                <Label htmlFor="assessment-comments">Additional comments (optional)</Label>
                <Textarea id="assessment-comments" maxLength={1000} rows={3} value={contact.additionalComments} onChange={(event) => updateContact("additionalComments", event.target.value)} className="mt-2 rounded-none bg-white" />
              </div>
              <label className="flex items-start gap-3 text-sm leading-6 text-[#59625a]">
                <input type="checkbox" checked={contact.marketingConsent} onChange={(event) => updateContact("marketingConsent", event.target.checked)} className="mt-1 accent-[#728a50]" />
                <span>Send me occasional BuildMoat updates. This is optional and does not affect access to my assessment results.</span>
              </label>
              <p className="text-xs leading-5 text-[#687169]">
                We use these details to prepare your assessment, email your report and follow up about your request. See our{" "}
                <Link href="/privacy" className="underline underline-offset-2 hover:text-[#202622]">Privacy Policy</Link>.
              </p>
              {formError && <p role="alert" className="border-l-2 border-[#a64e43] bg-[#f2dfdc] px-4 py-3 text-sm text-[#74372f]">{formError}</p>}
              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                <Button type="button" variant="outline" onClick={() => setPhase("questionnaire")} className="min-h-11 rounded-none border-[#b8c0b5]">
                  <ArrowLeft className="mr-2 h-4 w-4" /> Back to answers
                </Button>
                <Button type="submit" disabled={isSubmitting} className="min-h-11 rounded-none bg-[#202622] px-6 text-white hover:bg-[#354039]">
                  {isSubmitting ? <><LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> Preparing findings</> : <>View my assessment <ArrowRight className="ml-2 h-4 w-4" /></>}
                </Button>
              </div>
            </form>
          </div>
        </main>
      );
    }

    if (!result) return null;
    const emailMessage = emailStatus === "sent"
      ? `A detailed report has been emailed to ${contact.email}.`
      : emailStatus === "failed"
        ? `We could not confirm delivery to ${contact.email}. Your on-screen findings are available below.`
        : "Your findings are available below.";

    return (
      <main className="min-h-[75vh] bg-[#f3f4ef] px-5 py-28 sm:px-8 md:py-36 lg:px-14">
        <div className="mx-auto max-w-5xl">
          <div className="border-b border-[#cbd1c8] pb-8">
            <p className="font-mono text-[10px] uppercase tracking-[.2em] text-[#7b9259]">Your AI Authority &amp; Value Assessment</p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-[-.05em] text-[#202622] md:text-5xl">Your findings, {contact.firstName}.</h1>
            <p className="mt-3 text-sm text-[#616a62]">Workflow: <strong className="text-[#202622]">{getWorkflowLabel(answers.workflow)}</strong></p>
            <p role="status" className={`mt-5 border-l-2 px-4 py-3 text-sm ${emailStatus === "sent" ? "border-[#7b9259] bg-[#e5eddb] text-[#33472a]" : "border-[#ad8a3d] bg-[#f3ead7] text-[#654f26]"}`}>{emailMessage}</p>
            {emailStatus === "failed" && (
              <Button type="button" variant="outline" onClick={resendReport} disabled={isResending} className="mt-3 rounded-none border-[#b8c0b5]">
                {isResending ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : null}
                Retry report email
              </Button>
            )}
            {formError && <p role="alert" className="mt-3 text-sm text-[#74372f]">{formError}</p>}
          </div>

          <section className="grid gap-8 border-b border-[#cbd1c8] py-8 md:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[.17em] text-[#7b9259]">Commercial opportunity</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-.03em] text-[#202622]">What greater autonomy could support</h2>
            </div>
            <p className="text-base leading-7 text-[#4f5850]">{result.commercialOpportunity}</p>
          </section>

          <section className="border-b border-[#cbd1c8] py-8">
            <div className="grid gap-5 md:grid-cols-[.8fr_1.2fr]">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[.17em] text-[#7b9259]">Your workflow</p>
                <h2 className="mt-3 text-2xl font-semibold tracking-[-.03em] text-[#202622]">The opportunity you described</h2>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#202622]">{String(answers.action)}</p>
                <p className="mt-2 text-sm leading-6 text-[#4f5850]">
                  Selected outcomes: {Array.isArray(answers.outcomes) ? answers.outcomes.map((item) => String(item).replace(/-/g, " ")).join(", ") : "Not supplied"}.
                </p>
                {["monthlyVolume", "manualMinutes", "targetImprovement", "estimatedBenefit"].some((key) => String(answers[key] ?? "").length > 0) && (
                  <div className="mt-4 border-l-2 border-[#7b9259] bg-white/70 px-4 py-3">
                    <p className="text-xs font-semibold text-[#303830]">Participant-provided estimates, not independently verified</p>
                    <ul className="mt-2 space-y-1 text-xs leading-5 text-[#616a62]">
                      {String(answers.monthlyVolume ?? "").length > 0 && <li>Monthly workflow volume: {String(answers.monthlyVolume)}</li>}
                      {String(answers.manualMinutes ?? "").length > 0 && <li>Current manual time per case: {String(answers.manualMinutes)} minutes</li>}
                      {String(answers.targetImprovement ?? "").length > 0 && <li>Target improvement: {String(answers.targetImprovement)}%</li>}
                      {String(answers.estimatedBenefit ?? "").length > 0 && <li>Estimated business benefit: {String(answers.estimatedBenefit)}</li>}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </section>

          <section className="py-9">
            <p className="font-mono text-[9px] uppercase tracking-[.17em] text-[#7b9259]">Seven assessment dimensions</p>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {result.dimensions.map((dimension) => (
                <article key={dimension.key} className={`border p-5 ${statusStyle(dimension.status)}`}>
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-semibold">{dimension.title}</h2>
                    <span className="shrink-0 text-xs font-semibold">{dimension.label}</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 opacity-90">{dimension.explanation}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="grid gap-8 border-y border-[#cbd1c8] py-8 md:grid-cols-2">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[.17em] text-[#7b9259]">Primary finding</p>
              <p className="mt-3 text-base leading-7 text-[#303830]">{result.primaryFinding}</p>
            </div>
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[.17em] text-[#7b9259]">Recommended next step</p>
              <p className="mt-3 text-base leading-7 text-[#303830]">{result.recommendedNextAction}</p>
            </div>
          </section>

          <p className="mt-7 text-xs leading-5 text-[#747d74]">
            This assessment provides indicative findings based on information supplied by you. It is not a regulatory compliance determination, independent assurance opinion or authorisation to deploy an AI system. Validate findings against your organisation&apos;s actual controls, policies and operating environment.
          </p>

          <section className="mt-9 flex flex-col justify-between gap-5 border border-[#202622] bg-[#202622] p-6 text-[#f3f4ef] sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[.16em] text-[#c4e66c]">Your next conversation</p>
              <h2 className="mt-2 text-xl font-semibold">Discuss the workflow and its next step.</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-white/65">{result.recommendedNextAction}</p>
            </div>
            <a href="/contact?intent=authority-value-assessment" onClick={() => trackEvent("authority_assessment_followup_cta_clicked", "assessment", "results")} className="inline-flex min-h-11 shrink-0 items-center justify-center bg-[#c4e66c] px-5 text-sm font-semibold text-[#202622] hover:bg-[#d4ef8c]">
              Discuss this workflow <ChevronRight className="ml-2 h-4 w-4" />
            </a>
          </section>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button type="button" onClick={assessAnotherWorkflow} className="inline-flex items-center gap-2 text-sm font-semibold text-[#344434] underline underline-offset-4">
              Assess another workflow <ArrowRight className="h-4 w-4" />
            </button>
            <span className="inline-flex items-center gap-2 text-xs text-[#758076]"><Check className="h-3.5 w-3.5" /> No overall compliance score is calculated.</span>
          </div>
        </div>
      </main>
    );
  })();

  return (
    <div className="min-h-screen bg-[#f3f4ef]">
      <SEO
        title="AI Authority & Value Assessment | BuildMoat"
        description="Explore where greater AI autonomy could unlock commercial value, what authority and controls are needed, and how institutional accountability can be retained."
        canonical="/assessment"
      />
      <Navigation />
      {content}
      <Footer />
    </div>
  );
}
