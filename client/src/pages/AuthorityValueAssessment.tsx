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
import { formatAssessmentAnswer } from "@shared/authorityAssessmentLabels";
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
  // Always render the assessment introduction on entry. Retain saved answers,
  // but do not restore an in-progress phase before the visitor sees the intro.
  const [phase, setPhase] = useState<Phase>("landing");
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

  async function downloadReport() {
    if (!assessmentId || !accessToken) return;
    setFormError("");
    try {
      const response = await fetch(`/api/authority-value-assessments/${assessmentId}/download`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accessToken }),
      });
      if (!response.ok) {
        const data = await readJsonResponse(response);
        throw new Error(data.error || "The report could not be downloaded.");
      }
      const url = URL.createObjectURL(await response.blob());
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `buildmoat-assessment-${assessmentId.slice(0, 8)}.html`;
      anchor.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "The report could not be downloaded.");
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
    setPhase("landing");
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
      ? `Resend accepted the report for ${contact.email}. This confirms the provider accepted it, not final delivery to the inbox.`
      : emailStatus === "failed"
        ? `We could not confirm delivery to ${contact.email}. Your on-screen findings are available below.`
        : "Your findings are available below.";

    return (
      <main className="min-h-[75vh] bg-[#f4f6f8] px-4 py-24 text-[#172b42] sm:px-8 md:py-28">
        <div className="mx-auto max-w-6xl">
          <header className="mb-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#9a7838]">AI Authority &amp; Value Assessment · Executive summary</p>
            <h1 className="mt-3 max-w-4xl text-3xl font-semibold leading-tight tracking-[-.035em] md:text-4xl">{result.executiveHeadline}</h1>
            <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-600">{result.executiveSummary}</p>
            <p className="mt-4 text-sm text-slate-600">{contact.organisationName} · {getWorkflowLabel(answers.workflow)} · {String(answers.action || "Action not supplied")}</p>
            <div role="status" className="mt-4 rounded-md bg-slate-50 px-4 py-3 text-sm text-slate-700">{emailMessage}</div>
            {emailStatus === "failed" && <Button type="button" variant="outline" onClick={resendReport} disabled={isResending} className="mt-3">{isResending ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : null}Retry report email</Button>}
            {formError && <p role="alert" className="mt-3 text-sm text-red-800">{formError}</p>}
          </header>

          <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
            <h2 className="text-xl font-semibold">Commercial opportunity</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{result.commercialOpportunity}</p>
            <p className="mt-2 text-sm font-medium text-[#8d6d31]">Intended outcomes: {Array.isArray(answers.outcomes) ? answers.outcomes.map((item) => formatAssessmentAnswer("outcomes", item)).join(", ") : "Not established"}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Selected metric", result.commercialModel.metric],
                ["Monthly manual hours", result.commercialModel.monthlyManualHours === null ? "Not calculated" : `${result.commercialModel.monthlyManualHours.toLocaleString("en-GB", { maximumFractionDigits: 1 })} hours`],
                ["Potential capacity released yearly", result.commercialModel.potentialAnnualHoursReleased === null ? "Not calculated" : `${result.commercialModel.potentialAnnualHoursReleased.toLocaleString("en-GB", { maximumFractionDigits: 1 })} hours`],
                ["Participant estimate", result.commercialModel.participantEstimatedAnnualBenefitGBP === null ? "Not supplied" : `£${result.commercialModel.participantEstimatedAnnualBenefitGBP.toLocaleString("en-GB")}`],
              ].map(([label, value]) => <div key={label} className="rounded-lg border border-slate-200 p-4"><p className="text-xs text-slate-500">{label}</p><p className="mt-2 font-semibold">{value}</p></div>)}
            </div>
            <p className="mt-4 text-xs leading-5 text-slate-500">{result.commercialModel.qualification}</p>
          </section>

          <section className="mb-6 grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
            <article className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
              <h2 className="text-lg font-semibold">Priority finding</h2><p className="mt-3 text-sm leading-6 text-slate-700">{result.primaryFinding}</p>
            </article>
            <article className="rounded-xl border border-[#d6c7a6] bg-[#fbf8f1] p-5 sm:p-7">
              <h2 className="text-lg font-semibold">{result.nextStep.title}</h2><p className="mt-3 text-sm leading-6 text-slate-700">{result.nextStep.description}</p>
              <a href={result.nextStep.href} onClick={() => trackEvent("authority_assessment_followup_cta_clicked", "assessment", "results")} className="mt-4 inline-flex min-h-11 items-center rounded-md bg-[#172b42] px-4 py-2 text-sm font-semibold text-white">{result.nextStep.ctaLabel}<ChevronRight className="ml-2 h-4 w-4" /></a>
            </article>
          </section>

          <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
            <h2 className="text-xl font-semibold">Assessment dimensions</h2>
            <div className="mt-4 divide-y divide-slate-100">
              {result.dimensions.map((dimension) => <details key={dimension.key} className="py-3">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                  <span className="font-medium">{dimension.title}</span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">{dimension.label}</span>
                </summary>
                <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-600">{dimension.explanation}</p>
              </details>)}
            </div>
          </section>

          <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
            <h2 className="text-xl font-semibold">Recommended action plan</h2>
            <ol className="mt-4 space-y-3">{result.recommendedActions.map((action, index) => <li key={action} className="flex gap-3 text-sm leading-6"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-slate-100 text-xs font-semibold">{index + 1}</span>{action}</li>)}</ol>
          </section>

          <details className="mb-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
            <summary className="cursor-pointer font-semibold">How BuildMoat could support this opportunity</summary>
            <p className="mt-3 text-sm leading-6 text-slate-600">{result.buildMoatSupport.summary}</p>
            {result.buildMoatSupport.capabilities.length > 0 && <ul className="mt-4 space-y-2 text-sm text-slate-600">{result.buildMoatSupport.capabilities.map((item) => <li key={item.name}><strong>{item.name}:</strong> {item.role}</li>)}</ul>}
          </details>

          <p className="text-xs leading-5 text-slate-500">This deterministic assessment uses participant-provided information. It is not an audit, regulatory opinion, legal advice, deployment approval, performance benchmark or verified forecast. Capacity released is not equivalent to cash savings. Validate all findings against your institution's policies, data and control environment.</p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <Button type="button" variant="outline" onClick={downloadReport}>Download report</Button>
              <Button type="button" variant="outline" onClick={() => window.print()}>Print or save as PDF</Button>
            </div>
            <button type="button" onClick={assessAnotherWorkflow} className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4">Assess another workflow <ArrowRight className="h-4 w-4" /></button>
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
