import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation, Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Mail, MailCheck, MailX, TrendingUp, Users, Target, LogOut, LayoutDashboard, Inbox } from "lucide-react";
import { format } from "date-fns";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface LeadWithAssessment {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  companyName: string;
  role: string;
  industry: string;
  companySize: string;
  biggestChallenge: string;
  website: string | null;
  location: string | null;
  howDidYouHear: string | null;
  createdAt: Date;
  assessmentId: string | null;
  threatScore: number | null;
  moatScore: number | null;
  totalScore: number | null;
  scoreBand: string | null;
  missionAlignment: number | null;
  organicLeadership: number | null;
  authenticEngagement: number | null;
  tribalIdentity: number | null;
  emailStatus: string | null;
  completedAt: Date | null;
}

export default function Admin() {
  const [, setLocation] = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [scoreBandFilter, setScoreBandFilter] = useState<string>("all");
  const [emailStatusFilter, setEmailStatusFilter] = useState<string>("all");
  const { toast } = useToast();

  // Check authentication
  const { data: session, isLoading: sessionLoading } = useQuery<{ authenticated: boolean; username?: string }>({
    queryKey: ["/api/auth/session"],
    staleTime: 0,
    gcTime: 0,
  });

  // Logout mutation
  const logoutMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/auth/logout");
      return response;
    },
    onSuccess: () => {
      toast({
        title: "Logged out successfully",
        description: "You have been logged out of the admin dashboard.",
      });
      setLocation("/");
    },
    onError: () => {
      toast({
        title: "Logout failed",
        description: "There was an error logging out. Please try again.",
        variant: "destructive",
      });
    },
  });

  const { data: leads = [], isLoading } = useQuery<LeadWithAssessment[]>({
    queryKey: ["/api/admin/leads"],
    enabled: session?.authenticated === true,
  });

  // Redirect to login if not authenticated (using useEffect to avoid setState during render)
  useEffect(() => {
    if (!sessionLoading && !session?.authenticated) {
      setLocation("/login");
    }
  }, [sessionLoading, session, setLocation]);

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      searchTerm === "" ||
      lead.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.companyName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesScoreBand =
      scoreBandFilter === "all" || lead.scoreBand === scoreBandFilter;

    const matchesEmailStatus =
      emailStatusFilter === "all" || lead.emailStatus === emailStatusFilter;

    return matchesSearch && matchesScoreBand && matchesEmailStatus;
  });

  const metrics = {
    totalLeads: leads.length,
    completedAssessments: leads.filter((l) => l.assessmentId !== null).length,
    emailsSent: leads.filter((l) => l.emailStatus === "sent").length,
    averageScore:
      leads.filter((l) => l.totalScore !== null).length > 0
        ? Math.round(
            leads
              .filter((l) => l.totalScore !== null)
              .reduce((sum, l) => sum + (l.totalScore || 0), 0) /
              leads.filter((l) => l.totalScore !== null).length
          )
        : 0,
  };

  const scoreBandCounts = {
    fortress: leads.filter((l) => l.scoreBand === "fortress").length,
    defensible: leads.filter((l) => l.scoreBand === "defensible").length,
    vulnerable: leads.filter((l) => l.scoreBand === "vulnerable").length,
    critical: leads.filter((l) => l.scoreBand === "critical").length,
    existential: leads.filter((l) => l.scoreBand === "existential").length,
  };

  const getScoreBandColor = (band: string | null) => {
    if (!band) return "secondary";
    switch (band) {
      case "fortress":
        return "default";
      case "defensible":
        return "default";
      case "vulnerable":
        return "secondary";
      case "critical":
        return "destructive";
      case "existential":
        return "destructive";
      default:
        return "secondary";
    }
  };

  const getEmailStatusIcon = (status: string | null) => {
    if (!status) return <Mail className="h-4 w-4 text-muted-foreground" />;
    switch (status) {
      case "sent":
        return <MailCheck className="h-4 w-4 text-green-600" />;
      case "failed":
        return <MailX className="h-4 w-4 text-destructive" />;
      default:
        return <Mail className="h-4 w-4 text-muted-foreground" />;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-lg">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold mb-2">MOAT Assessment Dashboard</h1>
            <p className="text-muted-foreground">
              Track and manage assessment leads
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/admin/inbox">
              <Button variant="outline" className="rounded-full" data-testid="button-inbox">
                <Inbox className="w-4 h-4 mr-2" />
                Unified Inbox
              </Button>
            </Link>
            <Link href="/admin/product">
              <Button variant="outline" className="rounded-full" data-testid="button-product-dashboard">
                <LayoutDashboard className="w-4 h-4 mr-2" />
                Product Dashboard
              </Button>
            </Link>
            <Button
              variant="outline"
              size="default"
              onClick={() => logoutMutation.mutate()}
              disabled={logoutMutation.isPending}
              data-testid="button-logout"
              className="flex items-center gap-2 rounded-full"
            >
              <LogOut className="h-4 w-4" />
              {logoutMutation.isPending ? "Logging out..." : "Logout"}
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Leads</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="metric-total-leads">
                {metrics.totalLeads}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Assessments
              </CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="metric-assessments">
                {metrics.completedAssessments}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Emails Sent</CardTitle>
              <MailCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="metric-emails-sent">
                {metrics.emailsSent}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Score</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="metric-avg-score">
                {metrics.averageScore}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Score Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-5 gap-4">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">Fortress</p>
                <p className="text-2xl font-bold text-green-600" data-testid="dist-fortress">
                  {scoreBandCounts.fortress}
                </p>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">Defensible</p>
                <p className="text-2xl font-bold text-blue-600" data-testid="dist-defensible">
                  {scoreBandCounts.defensible}
                </p>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">Vulnerable</p>
                <p className="text-2xl font-bold text-orange-600" data-testid="dist-vulnerable">
                  {scoreBandCounts.vulnerable}
                </p>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">Critical</p>
                <p className="text-2xl font-bold text-red-600" data-testid="dist-critical">
                  {scoreBandCounts.critical}
                </p>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">Existential</p>
                <p className="text-2xl font-bold text-red-700" data-testid="dist-existential">
                  {scoreBandCounts.existential}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
              <CardTitle>All Leads ({filteredLeads.length})</CardTitle>
              <div className="flex flex-col md:flex-row gap-2 w-full md:w-auto">
                <div className="relative flex-1 md:w-64">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search leads..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8"
                    data-testid="input-search"
                  />
                </div>
                <Select value={scoreBandFilter} onValueChange={setScoreBandFilter}>
                  <SelectTrigger className="w-full md:w-40" data-testid="select-score-filter">
                    <SelectValue placeholder="Score band" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Scores</SelectItem>
                    <SelectItem value="fortress">Fortress</SelectItem>
                    <SelectItem value="defensible">Defensible</SelectItem>
                    <SelectItem value="vulnerable">Vulnerable</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                    <SelectItem value="existential">Existential</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={emailStatusFilter} onValueChange={setEmailStatusFilter}>
                  <SelectTrigger className="w-full md:w-40" data-testid="select-email-filter">
                    <SelectValue placeholder="Email status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="sent">Sent</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Company</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Threat Score</TableHead>
                    <TableHead>MOAT Score</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Band</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Challenge</TableHead>
                    <TableHead>Source</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLeads.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={11} className="text-center text-muted-foreground">
                        No leads found
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredLeads.map((lead) => (
                      <TableRow key={lead.id} data-testid={`row-lead-${lead.id}`}>
                        <TableCell className="font-medium">
                          {lead.firstName} {lead.lastName}
                        </TableCell>
                        <TableCell>{lead.companyName}</TableCell>
                        <TableCell>{lead.email}</TableCell>
                        <TableCell>
                          {lead.threatScore !== null ? (
                            <div className="flex flex-col">
                              <span className="font-semibold">{lead.threatScore}/100</span>
                            </div>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </TableCell>
                        <TableCell>
                          {lead.moatScore !== null ? (
                            <div className="flex flex-col gap-1">
                              <span className="font-semibold">{lead.moatScore}/200</span>
                              {lead.missionAlignment !== null && (
                                <div className="text-xs text-muted-foreground space-y-0.5">
                                  <div>Mission: {lead.missionAlignment}/50</div>
                                  <div>Leadership: {lead.organicLeadership}/50</div>
                                  <div>Engagement: {lead.authenticEngagement}/50</div>
                                  <div>Identity: {lead.tribalIdentity}/50</div>
                                </div>
                              )}
                            </div>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </TableCell>
                        <TableCell>
                          {lead.totalScore !== null ? (
                            <span className="font-semibold">{lead.totalScore}/300</span>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </TableCell>
                        <TableCell>
                          {lead.scoreBand ? (
                            <Badge variant={getScoreBandColor(lead.scoreBand)}>
                              {lead.scoreBand.toUpperCase()}
                            </Badge>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getEmailStatusIcon(lead.emailStatus)}
                            <span className="text-sm capitalize">
                              {lead.emailStatus || "pending"}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="max-w-xs truncate">
                          {lead.biggestChallenge}
                        </TableCell>
                        <TableCell>{lead.howDidYouHear || "-"}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {format(new Date(lead.createdAt), "MMM d, yyyy")}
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
