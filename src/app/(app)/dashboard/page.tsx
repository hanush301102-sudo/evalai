
'use client';
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowDownRight,
  FileText,
  CheckCircle2,
  AlertCircle,
  DollarSign,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getProposals } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { StatusBadge } from "@/components/status-badge";
import { format } from "date-fns";
import { useState, useEffect } from "react";
import { type Proposal } from "@/lib/types";
import { AnalyticsCharts } from "@/components/analytics-charts";

export default function Dashboard() {
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [recentProposals, setRecentProposals] = useState<Proposal[]>([]);
  const [isClient, setIsClient] = useState(false);
  const [totalProposals, setTotalProposals] = useState(0);
  const [approvedCount, setApprovedCount] = useState(0);
  const [pendingCount, setPendingCount] = useState(0);
  const [totalBudget, setTotalBudget] = useState(0);

  useEffect(() => {
    setIsClient(true);
    getProposals().then(data => {
      setProposals(data);
      setRecentProposals(data.slice(0, 4));
      setTotalProposals(data.length);
      setApprovedCount(data.filter(p => p.status === 'Approved').length);
      setPendingCount(data.filter(p => ['Submitted', 'Under Review'].includes(p.status)).length);
      setTotalBudget(data.reduce((sum, p) => sum + p.budget, 0));
    });
  }, []);
  
  if (!isClient) {
    return null; 
  }

  const approvalRate = totalProposals > 0 ? (approvedCount / totalProposals) * 100 : 0;

  return (
    <main className="flex-1 p-4 lg:p-8">
        <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
                <Card className="shadow-soft-dark">
                    <CardHeader className="p-5">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Proposals</CardTitle>
                    </CardHeader>
                    <CardContent className="p-5 pt-0">
                        <p className="text-3xl font-bold">{totalProposals}</p>
                        <p className="text-sm font-medium text-green-500 flex items-center gap-1"><ArrowUpRight className="size-4" />+5.2%</p>
                    </CardContent>
                </Card>
                <Card className="shadow-soft-dark">
                    <CardHeader className="p-5">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Approval Rate</CardTitle>
                    </CardHeader>
                    <CardContent className="p-5 pt-0">
                        <p className="text-3xl font-bold">{approvalRate.toFixed(0)}%</p>
                        <p className="text-sm font-medium text-red-500 flex items-center gap-1"><ArrowDownRight className="size-4" />-1.8%</p>
                    </CardContent>
                </Card>
                <Card className="shadow-soft-dark">
                    <CardHeader className="p-5">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Pending Reviews</CardTitle>
                    </CardHeader>
                    <CardContent className="p-5 pt-0">
                        <p className="text-3xl font-bold">{pendingCount}</p>
                        <p className="text-sm font-medium text-green-500 flex items-center gap-1"><ArrowUpRight className="size-4" />+3</p>
                    </CardContent>
                </Card>
                <Card className="shadow-soft-dark">
                    <CardHeader className="p-5">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Funding</CardTitle>
                    </CardHeader>
                    <CardContent className="p-5 pt-0">
                        <p className="text-3xl font-bold">{formatCurrency(totalBudget)}</p>
                        <p className="text-sm font-medium text-green-500 flex items-center gap-1"><ArrowUpRight className="size-4" />+12.5%</p>
                    </CardContent>
                </Card>
            </div>
            
            <div className="lg:col-span-5 rounded-lg border bg-card text-card-foreground shadow-soft-dark overflow-hidden">
                <div className="p-6">
                    <h3 className="text-base font-semibold">Recent Submissions</h3>
                </div>
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader className="bg-white/5">
                            <TableRow>
                                <TableHead className="px-6 py-3 font-medium text-muted-foreground uppercase tracking-wider">Proposal Title</TableHead>
                                <TableHead className="px-6 py-3 font-medium text-muted-foreground uppercase tracking-wider">Lead Researcher</TableHead>
                                <TableHead className="px-6 py-3 font-medium text-muted-foreground uppercase tracking-wider">Date</TableHead>
                                <TableHead className="px-6 py-3 font-medium text-muted-foreground uppercase tracking-wider">Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {recentProposals.length > 0 ? recentProposals.map((proposal) => (
                                <TableRow key={proposal.id} className="border-border hover:bg-white/5 transition-colors">
                                    <TableCell className="px-6 py-4 font-medium whitespace-nowrap">
                                        <Link href={`/proposals/${proposal.id}`} className="hover:underline">
                                            {proposal.title}
                                        </Link>
                                    </TableCell>
                                    <TableCell className="px-6 py-4 text-muted-foreground">{proposal.submittedBy}</TableCell>
                                    <TableCell className="px-6 py-4 text-muted-foreground">
                                        {format(new Date(proposal.submittedAt), "yyyy-MM-dd")}
                                    </TableCell>
                                    <TableCell className="px-6 py-4">
                                        <StatusBadge status={proposal.status} />
                                    </TableCell>
                                </TableRow>
                            )) : (
                                <TableRow>
                                    <TableCell colSpan={4} className="h-24 text-center">No recent proposals.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </div>
    </main>
  );
}

