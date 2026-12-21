import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation, Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Search, Users, LogOut, LayoutDashboard, Inbox, ChevronDown } from "lucide-react";
import { format } from "date-fns";
import { apiRequest } from "@/lib/queryClient";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

type SubmissionType = "all" | "moat" | "product" | "waitlist" | "skills-mapper" | "compliance" | "demo";

interface UnifiedRow {
  id: string;
  name: string;
  email: string;
  company: string;
  type: SubmissionType;
  typeLabel: string;
  detail: string;
  date: Date;
}

const TYPE_COLOURS: Record<string, string> = {
  moat: "bg-blue-100 text-blue-800",
  product: "bg-purple-100 text-purple-800",
  waitlist: "bg-yellow-100 text-yellow-800",
  "skills-mapper": "bg-green-100 text-green-800",
  compliance: "bg-orange-100 text-orange-800",
  demo: "bg-red-100 text-red-800",
};

const TABS: { key: SubmissionType; label: string }[] = [
  { key: "all", label: "All Submissions" },
  { key: "demo", label: "Demo Requests" },
  { key: "moat", label: "MOAT Leads" },
  { key: "product", label: "Product Leads" },
  { key: "waitlist", label: "Waitlists" },
  { key: "skills-mapper", label: "Skills Mapper" },
  { key: "compliance", label: "Compliance Waitlist" },
];

export default function AdminInbox() {
  const [, setLocation] = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState<SubmissionType>("all");
  const { toast } = useToast();

  const { data: session, isLoading: sessionLoading } = useQuery<{ authenticated: boolean }>({
    queryKey: ["/api/auth/session"],
    staleTime: 0,
    gcTime: 0,
  });

  useEffect(() => {
    if (!sessionLoading && !session?.authenticated) setLocation("/login");
  }, [sessionLoading, session, setLocation]);

  const logoutMutation = useMutation({
    mutationFn: () => apiRequest("POST", "/api/auth/logout"),
    onSuccess: () => { toast({ title: "Logged out" }); setLocation("/"); },
  });

  const { data: moatLeads = [] } = useQuery<any[]>({
    queryKey: ["/api/admin/leads"],
    enabled: session?.authenticated === true,
  });
  const { data: productLeads = [] } = useQuery<any[]>({
    queryKey: ["/api/admin/product-leads"],
    enabled: session?.authenticated === true,
  });
  const { data: waitlistEntries = [] } = useQuery<any[]>({
    queryKey: ["/api/admin/waitlist"],
    enabled: session?.authenticated === true,
  });
  const { data: skillsLeads = [] } = useQuery<any[]>({
    queryKey: ["/api/admin/skills-mapper"],
    enabled: session?.authenticated === true,
  });
  const { data: complianceEntries = [] } = useQuery<any[]>({
    queryKey: ["/api/admin/compliance-waitlist"],
    enabled: session?.authenticated === true,
  });
  const { data: demoRequests = [] } = useQuery<any[]>({
    queryKey: ["/api/admin/demo-requests"],
    enabled: session?.authenticated === true,
  });

  const allRows: UnifiedRow[] = [
    ...demoRequests.map((d: any) => ({
      id: d.id,
      name: `${d.firstName} ${d.lastName}`,
      email: d.email,
      company: d.company || "",
      type: "demo" as SubmissionType,
      typeLabel: "Demo Request",
      detail: `${d.jobRole} — ${d.subSector}`,
      date: new Date(d.createdAt),
    })),
    ...moatLeads.map((l: any) => ({
      id: l.id,
      name: `${l.firstName} ${l.lastName}`,
      email: l.email,
      company: l.companyName || "",
      type: "moat" as SubmissionType,
      typeLabel: "MOAT Lead",
      detail: l.scoreBand ? `Score: ${l.totalScore}/300 (${l.scoreBand})` : "No assessment yet",
      date: new Date(l.createdAt),
    })),
    ...productLeads.map((l: any) => ({
      id: l.id,
      name: `${l.firstName} ${l.lastName}`,
      email: l.email,
      company: l.companyName || "",
      type: "product" as SubmissionType,
      typeLabel: "Product Lead",
      detail: l.scoreBand ? `Score: ${l.totalScore} (${l.scoreBand})` : "No assessment yet",
      date: new Date(l.createdAt),
    })),
    ...waitlistEntries.map((e: any) => ({
      id: e.id,
      name: e.name || "(no name)",
      email: e.email,
      company: "",
      type: "waitlist" as SubmissionType,
      typeLabel: "Waitlist",
      detail: e.source || "workshop",
      date: new Date(e.createdAt),
    })),
    ...skillsLeads.map((l: any) => ({
      id: l.id,
      name: l.fullName,
      email: l.email,
      company: l.company || "",
      type: "skills-mapper" as SubmissionType,
      typeLabel: "Skills Mapper",
      detail: l.jobTitle || "",
      date: new Date(l.createdAt),
    })),
    ...complianceEntries.map((e: any) => ({
      id: e.id,
      name: `${e.firstName} ${e.lastName}`,
      email: e.email,
      company: "",
      type: "compliance" as SubmissionType,
      typeLabel: "Compliance Waitlist",
      detail: "AI-Native Compliance Managed Service",
      date: new Date(e.createdAt),
    })),
  ].sort((a, b) => b.date.getTime() - a.date.getTime());

  const filtered = allRows.filter((r) => {
    const matchesTab = activeTab === "all" || r.type === activeTab;
    const matchesSearch =
      searchTerm === "" ||
      r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.company.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const counts: Record<string, number> = {
    all: allRows.length,
    demo: demoRequests.length,
    moat: moatLeads.length,
    product: productLeads.length,
    waitlist: waitlistEntries.length,
    "skills-mapper": skillsLeads.length,
    compliance: complianceEntries.length,
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold mb-2">Unified Inbox</h1>
            <p className="text-muted-foreground">All submissions across every form and tool</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/admin">
              <Button variant="outline" className="rounded-full" data-testid="button-moat-dashboard">
                <LayoutDashboard className="w-4 h-4 mr-2" />
                MOAT Dashboard
              </Button>
            </Link>
            <Link href="/admin/product">
              <Button variant="outline" className="rounded-full" data-testid="button-product-dashboard">
                <LayoutDashboard className="w-4 h-4 mr-2" />
                Product Dashboard
              </Button>
            </Link>
            <Link href="/admin/authority-assessments">
              <Button variant="outline" className="rounded-full" data-testid="button-authority-assessments">
                <LayoutDashboard className="w-4 h-4 mr-2" />
                Authority Assessments
              </Button>
            </Link>
            <Button
              variant="outline"
              className="rounded-full"
              onClick={() => logoutMutation.mutate()}
              disabled={logoutMutation.isPending}
              data-testid="button-logout"
            >
              <LogOut className="h-4 w-4 mr-2" />
              {logoutMutation.isPending ? "Logging out..." : "Logout"}
            </Button>
          </div>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {TABS.map((tab) => (
            <Card
              key={tab.key}
              className={`cursor-pointer hover-elevate ${activeTab === tab.key ? "ring-2 ring-foreground" : ""}`}
              onClick={() => setActiveTab(tab.key)}
            >
              <CardContent className="pt-4 pb-4 text-center">
                <p className="text-2xl font-bold">{counts[tab.key]}</p>
                <p className="text-xs text-muted-foreground mt-1">{tab.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main table */}
        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
              <CardTitle>
                {TABS.find(t => t.key === activeTab)?.label} ({filtered.length})
              </CardTitle>
              <div className="relative w-full md:w-64">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, email, company..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                  data-testid="input-search"
                />
              </div>
            </div>

            {/* Tab strip */}
            <div className="flex flex-wrap gap-2 mt-4">
              {TABS.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-3 py-1.5 text-sm font-medium border transition-colors ${
                    activeTab === tab.key
                      ? "bg-foreground text-background border-foreground"
                      : "bg-background text-muted-foreground border-foreground/20 hover:border-foreground/50"
                  }`}
                  data-testid={`tab-${tab.key}`}
                >
                  {tab.label} ({counts[tab.key]})
                </button>
              ))}
            </div>
          </CardHeader>

          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Company</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Detail</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center text-muted-foreground py-12">
                        <Inbox className="w-8 h-8 mx-auto mb-2 opacity-30" />
                        No submissions found
                      </TableCell>
                    </TableRow>
                  ) : (
                    filtered.map((row) => (
                      <TableRow key={`${row.type}-${row.id}`} data-testid={`row-${row.type}-${row.id}`}>
                        <TableCell className="font-medium">{row.name}</TableCell>
                        <TableCell>{row.email}</TableCell>
                        <TableCell>{row.company || <span className="text-muted-foreground">-</span>}</TableCell>
                        <TableCell>
                          <span className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-sm ${TYPE_COLOURS[row.type] || ""}`}>
                            {row.typeLabel}
                          </span>
                        </TableCell>
                        <TableCell className="max-w-xs truncate text-muted-foreground text-sm">
                          {row.detail}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground whitespace-nowrap">
                          {format(row.date, "d MMM yyyy")}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
