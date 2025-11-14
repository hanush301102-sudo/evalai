
'use client';
import Link from "next/link";
import {
  ArrowUpRight,
  FileText,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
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
import { formatDistanceToNow } from "date-fns";
import { useState, useEffect } from "react";
import { type Proposal } from "@/lib/types";
import { Badge } from "@/components/ui/badge";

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
      setRecentProposals(data.slice(0, 5));
      setTotalProposals(data.length);
      setApprovedCount(data.filter(p => p.status === 'Approved').length);
      setPendingCount(data.filter(p => ['Submitted', 'Under Review'].includes(p.status)).length);
      setTotalBudget(data.reduce((sum, p) => sum + p.budget, 0));
    });
  }, []);
  
  if (!isClient) {
    return null; 
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <main className="flex flex-1 flex-col gap-4 md:gap-8">
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Proposals
              </CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalProposals}</div>
              <p className="text-xs text-muted-foreground">
                +1 from last month
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Approved
              </CardTitle>
              <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{approvedCount}</div>
              <p className="text-xs text-muted-foreground">
                {totalProposals > 0 ? ((approvedCount / totalProposals) * 100).toFixed(0) : 0}% approval rate
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pendingCount}</div>
              <p className="text-xs text-muted-foreground">
                In queue for evaluation
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Funding</CardTitle>
              <div className="h-4 w-4 text-muted-foreground font-bold text-lg">$</div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(totalBudget)}</div>
              <p className="text-xs text-muted-foreground">
                Across all proposals
              </p>
            </CardContent>
          </Card>
        </div>
        <div className="grid gap-4 md:gap-8">
          <Card>
            <CardHeader className="flex flex-row items-center">
              <div className="grid gap-2">
                <CardTitle>Recent Proposals</CardTitle>
                <CardDescription>
                  An overview of the latest submissions.
                </CardDescription>
              </div>
              <Button asChild size="sm" className="ml-auto gap-1">
                <Link href="/proposals">
                  View All
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Proposal</TableHead>
                    <TableHead className="hidden xl:table-cell">
                      Submitted
                    </TableHead>
                    <TableHead>Scores</TableHead>
                    <TableHead className="text-right">Budget</TableHead>
                    <TableHead className="text-right">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentProposals.length > 0 ? recentProposals.map((proposal) => {
                    const latestVersion = proposal.versions[proposal.versions.length - 1];
                    const evaluation = latestVersion?.evaluation;
                    
                    return (
                    <TableRow key={proposal.id}>
                      <TableCell>
                        <Link href={`/proposals/${proposal.id}`} className="hover:underline">
                          <div className="font-medium">{proposal.title}</div>
                          <div className="hidden text-sm text-muted-foreground md:inline">
                            {proposal.submittedBy}
                          </div>
                        </Link>
                      </TableCell>
                      <TableCell className="hidden xl:table-cell">
                        {formatDistanceToNow(new Date(proposal.submittedAt), { addSuffix: true })}
                      </TableCell>
                      <TableCell>
                        {evaluation ? (
                          <div className="flex gap-1.5 flex-wrap">
                            <Badge variant="secondary">N: {evaluation.noveltyScore}</Badge>
                            <Badge variant="secondary">F: {evaluation.technicalFeasibilityScore}</Badge>
                            <Badge variant="secondary">C: {evaluation.financialComplianceScore}</Badge>
                          </div>
                        ) : (
                          <span className="text-muted-foreground text-xs">N/A</span>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        {formatCurrency(proposal.budget)}
                      </TableCell>
                      <TableCell className="text-right">
                        <StatusBadge status={proposal.status} />
                      </TableCell>
                    </TableRow>
                  )}) : (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center">No recent proposals.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
