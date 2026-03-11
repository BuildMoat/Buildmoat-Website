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

interface ProductLeadWithAssessment {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  companyName: string;
  productName: string;
  role: string;
  createdAt: Date;
  assessmentId: string | null;
  totalScore: number | null;
  scoreBand: string | null;
  emailStatus: string | null;
  completedAt: Date | null;
}

export default function ProductAdmin() {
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

  const { data: leads = [], isLoading } = useQuery<ProductLeadWithAssessment[]>({
    queryKey: ["/api/admin/product-leads"],
    enabled: session?.authenticated === true,
  });

  // Redirect to login if not authenticated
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
      lead.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.productName.toLowerCase().includes(searchTerm.toLowerCase());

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
    lowRisk: leads.filter((l) => l.scoreBand === "Low Risk").length,
    moderateRisk: leads.filter((l) => l.scoreBand === "Moderate Risk").length,
    highRisk: leads.filter((l) => l.scoreBand === "High Risk").length,
    critical: leads.filter((l) => l.scoreBand === "Critical").length,
  };

  const getScoreBandColor = (band: string | null) => {
    if (!band) return "secondary";
    switch (band) {
      case "Low Risk":
        return "default";
      case "Moderate Risk":
        return "default";
      case "High Risk":
        return "destructive";
      case "Critical":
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
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2" data-testid="heading-product-admin">Product Assessment Dashboard</h1>
            <p className="text-muted-foreground">
              AI Commoditization Risk Assessment - Lead Generation & Insights
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/admin/inbox">
              <Button variant="outline" className="rounded-full" data-testid="button-inbox">
                <Inbox className="w-4 h-4 mr-2" />
                Unified Inbox
              </Button>
            </Link>
            <Link href="/admin">
              <Button variant="outline" className="rounded-full" data-testid="button-moat-dashboard">
                <LayoutDashboard className="w-4 h-4 mr-2" />
                MOAT Dashboard
              </Button>
            </Link>
            <Button
              variant="outline"
              onClick={() => logoutMutation.mutate()}
              disabled={logoutMutation.isPending}
              className="rounded-full"
              data-testid="button-logout"
            >
              <LogOut className="w-4 h-4 mr-2" />
              {logoutMutation.isPending ? "Logging out..." : "Logout"}
            </Button>
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Leads</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="metric-total-leads">{metrics.totalLeads}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed Assessments</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="metric-completed">{metrics.completedAssessments}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Emails Sent</CardTitle>
              <MailCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="metric-emails-sent">{metrics.emailsSent}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Score</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="metric-avg-score">{metrics.averageScore}/60</div>
            </CardContent>
          </Card>
        </div>

        {/* Risk Band Distribution */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Risk Band Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <div className="flex-1 min-w-[150px]">
                <div className="text-sm text-muted-foreground mb-1">Low Risk (46-60)</div>
                <div className="text-2xl font-bold">{scoreBandCounts.lowRisk}</div>
              </div>
              <div className="flex-1 min-w-[150px]">
                <div className="text-sm text-muted-foreground mb-1">Moderate Risk (31-45)</div>
                <div className="text-2xl font-bold">{scoreBandCounts.moderateRisk}</div>
              </div>
              <div className="flex-1 min-w-[150px]">
                <div className="text-sm text-muted-foreground mb-1">High Risk (16-30)</div>
                <div className="text-2xl font-bold">{scoreBandCounts.highRisk}</div>
              </div>
              <div className="flex-1 min-w-[150px]">
                <div className="text-sm text-muted-foreground mb-1">Critical (0-15)</div>
                <div className="text-2xl font-bold">{scoreBandCounts.critical}</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search by name, email, company, or product..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                    data-testid="input-search"
                  />
                </div>
              </div>
              <div className="w-full md:w-[200px]">
                <Select value={scoreBandFilter} onValueChange={setScoreBandFilter}>
                  <SelectTrigger data-testid="select-score-band">
                    <SelectValue placeholder="Filter by risk band" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Risk Bands</SelectItem>
                    <SelectItem value="Low Risk">Low Risk</SelectItem>
                    <SelectItem value="Moderate Risk">Moderate Risk</SelectItem>
                    <SelectItem value="High Risk">High Risk</SelectItem>
                    <SelectItem value="Critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="w-full md:w-[200px]">
                <Select value={emailStatusFilter} onValueChange={setEmailStatusFilter}>
                  <SelectTrigger data-testid="select-email-status">
                    <SelectValue placeholder="Filter by email status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Email Status</SelectItem>
                    <SelectItem value="sent">Sent</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Leads Table */}
        <Card>
          <CardHeader>
            <CardTitle>
              Product Assessment Leads ({filteredLeads.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Company</TableHead>
                    <TableHead>Product</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Score</TableHead>
                    <TableHead>Risk Band</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLeads.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={9} className="text-center text-muted-foreground py-8">
                        No leads found matching your filters
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredLeads.map((lead) => (
                      <TableRow key={lead.id} data-testid={`row-lead-${lead.id}`}>
                        <TableCell className="font-medium">
                          {lead.firstName} {lead.lastName}
                        </TableCell>
                        <TableCell>{lead.email}</TableCell>
                        <TableCell>{lead.companyName}</TableCell>
                        <TableCell>{lead.productName}</TableCell>
                        <TableCell>{lead.role}</TableCell>
                        <TableCell>
                          {lead.totalScore !== null ? (
                            <span className="font-semibold">{lead.totalScore}/60</span>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </TableCell>
                        <TableCell>
                          {lead.scoreBand ? (
                            <Badge variant={getScoreBandColor(lead.scoreBand)}>
                              {lead.scoreBand}
                            </Badge>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getEmailStatusIcon(lead.emailStatus)}
                            <span className="text-sm capitalize">{lead.emailStatus || "pending"}</span>
                          </div>
                        </TableCell>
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
