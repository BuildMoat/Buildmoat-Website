import { Fragment, useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "wouter";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, ChevronDown, ChevronUp, Trash2 } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

type AssessmentRecord = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  organisationName: string;
  jobTitle: string;
  country: string;
  organisationType: string;
  regulatoryStatus: string;
  workflow: string;
  stage: string;
  authorityStatus: string;
  commercialStatus: string;
  leadClassification: string;
  pilotReadiness: string;
  urgentReview: boolean;
  answers: Record<string, unknown>;
  additionalComments: string | null;
  result: Record<string, any>;
  qualification: Record<string, any>;
  emailStatus: string;
  emailAttempts: number;
  followUpStatus: string;
  marketingConsent: boolean;
  rulesVersion: string;
  createdAt: string;
};

const FOLLOW_UP_OPTIONS = ["new", "contacted", "qualified", "closed", "not-a-fit"];
const humanize = (value: unknown) =>
  String(value ?? "Unknown").replace(/[-_]/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

export default function AuthorityAssessmentAdmin() {
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState("all");
  const [sector, setSector] = useState("all");
  const [workflow, setWorkflow] = useState("all");
  const [stage, setStage] = useState("all");
  const [authorityGap, setAuthorityGap] = useState("all");
  const [commercial, setCommercial] = useState("all");
  const [followUp, setFollowUp] = useState("all");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [expandedId, setExpandedId] = useState("");
  const { data: session, isLoading: sessionLoading } = useQuery<{ authenticated: boolean }>({
    queryKey: ["/api/auth/session"],
    staleTime: 0,
    gcTime: 0,
  });
  const { data: records = [], isLoading, error } = useQuery<AssessmentRecord[]>({
    queryKey: ["/api/admin/authority-value-assessments"],
    enabled: session?.authenticated === true,
  });

  useEffect(() => {
    if (!sessionLoading && !session?.authenticated) setLocation("/login");
  }, [sessionLoading, session, setLocation]);

  const updateFollowUp = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const response = await apiRequest("PATCH", `/api/admin/authority-value-assessments/${id}/follow-up`, { status });
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/authority-value-assessments"] });
      toast({ title: "Follow-up status updated" });
    },
    onError: () => toast({ title: "Could not update follow-up status", variant: "destructive" }),
  });

  const deleteRecord = useMutation({
    mutationFn: async (id: string) => apiRequest("DELETE", `/api/admin/authority-value-assessments/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/authority-value-assessments"] });
      setExpandedId("");
      toast({ title: "Assessment record deleted" });
    },
    onError: () => toast({ title: "Could not delete the assessment record", variant: "destructive" }),
  });

  const uniqueValues = (field: keyof AssessmentRecord) =>
    Array.from(new Set(records.map((record) => String(record[field] ?? "")).filter(Boolean))).sort();

  const filtered = useMemo(() => records.filter((record) => {
    const date = new Date(record.createdAt);
    const matchesSearch = !search || [
      record.firstName, record.lastName, record.email, record.organisationName, record.jobTitle,
    ].some((item) => item.toLowerCase().includes(search.toLowerCase()));
    const authorityDimension = record.result?.dimensions?.find((item: any) => item.key === "authority");
    const matchesPriority = priority === "all" || record.leadClassification === priority;
    const matchesSector = sector === "all" || record.organisationType === sector;
    const matchesWorkflow = workflow === "all" || record.workflow === workflow;
    const matchesStage = stage === "all" || record.stage === stage;
    const matchesAuthority = authorityGap === "all" || authorityDimension?.status === authorityGap;
    const matchesCommercial = commercial === "all" || record.commercialStatus === commercial;
    const matchesFollowUp = followUp === "all" || record.followUpStatus === followUp;
    const matchesFrom = !fromDate || date >= new Date(`${fromDate}T00:00:00`);
    const matchesTo = !toDate || date <= new Date(`${toDate}T23:59:59`);
    return matchesSearch && matchesPriority && matchesSector && matchesWorkflow && matchesStage &&
      matchesAuthority && matchesCommercial && matchesFollowUp && matchesFrom && matchesTo;
  }), [records, search, priority, sector, workflow, stage, authorityGap, commercial, followUp, fromDate, toDate]);

  const selectClass = "h-10 w-full border border-input bg-background px-3 text-sm";

  if (sessionLoading || !session?.authenticated) {
    return <div className="min-h-screen bg-background p-10 text-sm text-muted-foreground">Loading assessment records…</div>;
  }

  return (
    <main className="min-h-screen bg-background px-4 py-8 md:px-8">
      <div className="mx-auto max-w-[1500px]">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link href="/admin/inbox" className="mb-3 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4" /> Unified Inbox
            </Link>
            <h1 className="text-3xl font-bold md:text-4xl">AI Authority &amp; Value Assessments</h1>
            <p className="mt-2 text-sm text-muted-foreground">Internal commercial classification and reported authority findings. Customer-facing results contain no sales scores.</p>
          </div>
          <div className="rounded border px-4 py-3 text-sm">
            <span className="font-semibold">{filtered.length}</span> of <span className="font-semibold">{records.length}</span> records
          </div>
        </header>

        {error && <p role="alert" className="mb-5 text-sm text-destructive">Could not load assessment records.</p>}
        <section aria-label="Assessment filters" className="mb-6 grid gap-3 rounded border p-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
          <input aria-label="Search assessments" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name, email, organisation" className={selectClass} />
          <select aria-label="Filter by priority" value={priority} onChange={(event) => setPriority(event.target.value)} className={selectClass}>
            <option value="all">All lead classifications</option>
            {uniqueValues("leadClassification").map((item) => <option key={item} value={item}>{humanize(item)}</option>)}
          </select>
          <select aria-label="Filter by sector" value={sector} onChange={(event) => setSector(event.target.value)} className={selectClass}>
            <option value="all">All sectors</option>
            {uniqueValues("organisationType").map((item) => <option key={item} value={item}>{humanize(item)}</option>)}
          </select>
          <select aria-label="Filter by workflow" value={workflow} onChange={(event) => setWorkflow(event.target.value)} className={selectClass}>
            <option value="all">All workflows</option>
            {uniqueValues("workflow").map((item) => <option key={item} value={item}>{humanize(item)}</option>)}
          </select>
          <select aria-label="Filter by initiative stage" value={stage} onChange={(event) => setStage(event.target.value)} className={selectClass}>
            <option value="all">All initiative stages</option>
            {uniqueValues("stage").map((item) => <option key={item} value={item}>{humanize(item)}</option>)}
          </select>
          <select aria-label="Filter by authority finding" value={authorityGap} onChange={(event) => setAuthorityGap(event.target.value)} className={selectClass}>
            <option value="all">All authority findings</option>
            {["green", "amber", "red", "grey"].map((item) => <option key={item} value={item}>{humanize(item)}</option>)}
          </select>
          <select aria-label="Filter by commercial opportunity" value={commercial} onChange={(event) => setCommercial(event.target.value)} className={selectClass}>
            <option value="all">All commercial findings</option>
            {uniqueValues("commercialStatus").map((item) => <option key={item} value={item}>{humanize(item)}</option>)}
          </select>
          <select aria-label="Filter by follow-up status" value={followUp} onChange={(event) => setFollowUp(event.target.value)} className={selectClass}>
            <option value="all">All follow-up statuses</option>
            {FOLLOW_UP_OPTIONS.map((item) => <option key={item} value={item}>{humanize(item)}</option>)}
          </select>
          <label className="text-xs text-muted-foreground">From<input aria-label="Submitted from date" type="date" value={fromDate} onChange={(event) => setFromDate(event.target.value)} className={`${selectClass} mt-1`} /></label>
          <label className="text-xs text-muted-foreground">To<input aria-label="Submitted to date" type="date" value={toDate} onChange={(event) => setToDate(event.target.value)} className={`${selectClass} mt-1`} /></label>
        </section>

        <div className="overflow-x-auto rounded border">
          <table className="w-full min-w-[950px] border-collapse text-left text-sm">
            <thead className="bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Submitted</th><th className="px-4 py-3">Organisation</th><th className="px-4 py-3">Workflow</th><th className="px-4 py-3">Classification</th><th className="px-4 py-3">Authority</th><th className="px-4 py-3">Email</th><th className="px-4 py-3">Follow-up</th><th className="px-4 py-3">Details</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr><td colSpan={8} className="px-4 py-10 text-center text-muted-foreground">Loading assessment records…</td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={8} className="px-4 py-10 text-center text-muted-foreground">No assessments match these filters.</td></tr>
              ) : filtered.map((record) => {
                const authority = record.result?.dimensions?.find((item: any) => item.key === "authority");
                const expanded = expandedId === record.id;
                return (
                  <Fragment key={record.id}>
                    <tr className="border-t align-top hover:bg-muted/30">
                      <td className="whitespace-nowrap px-4 py-3">{new Date(record.createdAt).toLocaleDateString("en-GB")}</td>
                      <td className="px-4 py-3"><strong>{record.organisationName}</strong><br /><span className="text-xs text-muted-foreground">{record.firstName} {record.lastName} · {record.email}</span></td>
                      <td className="px-4 py-3">{humanize(record.workflow)}<br /><span className="text-xs text-muted-foreground">{humanize(record.stage)}</span></td>
                      <td className="px-4 py-3">{humanize(record.leadClassification)}{record.urgentReview && <span className="ml-2 rounded bg-red-100 px-2 py-1 text-xs font-semibold text-red-800">Urgent review</span>}</td>
                      <td className="px-4 py-3">{humanize(authority?.label)}</td>
                      <td className="px-4 py-3">{humanize(record.emailStatus)}</td>
                      <td className="px-4 py-3">
                        <select aria-label={`Follow-up status for ${record.organisationName}`} value={record.followUpStatus} onChange={(event) => updateFollowUp.mutate({ id: record.id, status: event.target.value })} className="h-9 border bg-background px-2 text-xs">
                          {FOLLOW_UP_OPTIONS.map((status) => <option key={status} value={status}>{humanize(status)}</option>)}
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <button type="button" onClick={() => setExpandedId(expanded ? "" : record.id)} aria-expanded={expanded} className="inline-flex items-center gap-1 text-xs font-semibold underline">
                          {expanded ? "Close" : "Open"} {expanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                        </button>
                      </td>
                    </tr>
                    {expanded && (
                      <tr className="border-t bg-muted/20">
                        <td colSpan={8} className="p-5">
                          <div className="grid gap-5 lg:grid-cols-3">
                            <div>
                              <h2 className="font-semibold">Opportunity and context</h2>
                              <dl className="mt-3 space-y-2 text-sm">
                                <div><dt className="text-muted-foreground">Proposed action</dt><dd>{String(record.answers.action || "Not supplied")}</dd></div>
                                <div><dt className="text-muted-foreground">Commercial outcomes</dt><dd>{Array.isArray(record.answers.outcomes) ? record.answers.outcomes.map(humanize).join(", ") : "Not supplied"}</dd></div>
                                <div><dt className="text-muted-foreground">Pilot readiness</dt><dd>{humanize(record.pilotReadiness)}</dd></div>
                                <div><dt className="text-muted-foreground">Decision timeframe</dt><dd>{humanize(record.answers.decisionTimeframe)}</dd></div>
                                <div><dt className="text-muted-foreground">Sponsorship</dt><dd>{humanize(record.answers.sponsorship)}</dd></div>
                                <div><dt className="text-muted-foreground">Participant's own SMF status</dt><dd>{humanize(record.answers.participantSmf)}</dd></div>
                                <div><dt className="text-muted-foreground">Accountable function</dt><dd>{humanize(record.answers.accountableFunction)}</dd></div>
                                <div><dt className="text-muted-foreground">Mandate approver</dt><dd>{humanize(record.answers.mandateApprover)}</dd></div>
                                <div><dt className="text-muted-foreground">Institutional approvals</dt><dd>{Array.isArray(record.answers.approvals) ? record.answers.approvals.map(humanize).join(", ") : "Not supplied"}</dd></div>
                                {record.additionalComments && <div><dt className="text-muted-foreground">Additional comments</dt><dd>{record.additionalComments}</dd></div>}
                              </dl>
                            </div>
                            <div>
                              <h2 className="font-semibold">Classification and findings</h2>
                              <p className="mt-3 text-sm leading-6">{record.result?.classificationRationale || record.qualification?.rationale}</p>
                              <p className="mt-3 text-sm"><strong>Internal qualification:</strong> {record.qualification?.score ?? "—"}/10</p>
                              <p className="mt-2 text-sm"><strong>Primary finding:</strong> {record.result?.primaryFinding}</p>
                              <p className="mt-2 text-sm"><strong>Recommended action:</strong> {record.result?.recommendedNextAction}</p>
                            </div>
                            <div>
                              <h2 className="font-semibold">Assessment dimensions</h2>
                              <ul className="mt-3 space-y-2 text-sm">
                                {(record.result?.dimensions || []).map((dimension: any) => (
                                  <li key={dimension.key}><strong>{dimension.title}:</strong> {dimension.label}</li>
                                ))}
                              </ul>
                              <p className="mt-3 text-xs text-muted-foreground">Rules {record.rulesVersion} · {record.emailAttempts} email attempt(s) · {record.marketingConsent ? "Marketing opt-in recorded" : "No marketing opt-in"}</p>
                            </div>
                          </div>
                          <div className="mt-5 flex justify-end">
                            <button
                              type="button"
                              disabled={deleteRecord.isPending}
                              onClick={() => {
                                if (window.confirm(`Permanently delete the assessment record for ${record.organisationName}?`)) {
                                  deleteRecord.mutate(record.id);
                                }
                              }}
                              className="inline-flex items-center gap-2 text-xs font-semibold text-destructive hover:underline disabled:opacity-50"
                            >
                              <Trash2 className="h-3.5 w-3.5" /> Delete record
                            </button>
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
