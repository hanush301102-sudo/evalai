
'use client';

import { getProposalById } from "@/lib/data";
import { notFound, useParams } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  File,
  ChevronLeft,
  MessageSquare,
  History,
  Download,
  Star,
  Zap,
  ShieldCheck,
  ClipboardList,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/status-badge";
import { formatCurrency } from "@/lib/utils";
import { format } from "date-fns";
import { ProposalScoreChart } from "@/components/proposal-score-chart";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { ScoreExplanationDialog } from "@/components/score-explanation-dialog";
import React, { useEffect, useState } from "react";
import { Proposal } from "@/lib/types";

export default function ProposalDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [proposal, setProposal] = useState<Proposal | null>(null);

  useEffect(() => {
    if (id) {
      getProposalById(id).then(p => {
        if (!p) {
          notFound();
        } else {
          setProposal(p);
        }
      });
    }
  }, [id]);

  if (!proposal) {
    return <div>Loading...</div>; // Or a skeleton loader
  }

  const latestVersion = proposal.versions[proposal.versions.length - 1];
  const evaluation = latestVersion.evaluation;

  const scoreData = evaluation
    ? [
        { name: "Novelty", score: evaluation.noveltyScore },
        { name: "Feasibility", score: evaluation.technicalFeasibilityScore },
        { name: "Compliance", score: evaluation.financialComplianceScore },
      ]
    : [];

  return (
    <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
      <div className="mx-auto grid max-w-6xl flex-1 auto-rows-max gap-4">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" className="h-7 w-7" asChild>
            <Link href="/proposals">
              <ChevronLeft className="h-4 w-4" />
              <span className="sr-only">Back</span>
            </Link>
          </Button>
          <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
            {proposal.title}
          </h1>
          <StatusBadge status={proposal.status} />
          <div className="hidden items-center gap-2 md:ml-auto md:flex">
            {proposal.status === "Revision Requested" && (
                <Button>Revise Proposal</Button>
            )}
            <Button variant="outline" size="sm">
              Discard
            </Button>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-[1fr_250px] lg:grid-cols-3 lg:gap-8">
          <div className="grid auto-rows-max items-start gap-4 lg:col-span-2 lg:gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Proposal Details</CardTitle>
                <CardDescription>
                  Submitted by {proposal.submittedBy} on{" "}
                  {format(new Date(proposal.submittedAt), "PPP")}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6">
                  <div className="grid gap-3">
                    <h3 className="font-semibold">Abstract</h3>
                    <p className="text-sm text-muted-foreground">
                      {proposal.abstract}
                    </p>
                  </div>
                  <div className="grid gap-3">
                    <h3 className="font-semibold">Keywords</h3>
                    <div className="flex flex-wrap gap-2">
                      {proposal.keywords.map((keyword) => (
                        <Badge key={keyword} variant="secondary">
                          {keyword}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>AI Evaluation</CardTitle>
                  <CardDescription>
                    Automated analysis of the proposal.
                  </CardDescription>
                </div>
                {evaluation && (
                  <ScoreExplanationDialog proposal={proposal} evaluation={evaluation} />
                )}
              </CardHeader>
              <CardContent>
                {evaluation ? (
                  <div className="grid gap-6">
                    <div>
                      <h3 className="font-semibold mb-2">Scores</h3>
                      <div className="h-[200px]">
                        <ProposalScoreChart data={scoreData} type="line" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold">Reasoning</h3>
                      <p className="text-sm text-muted-foreground">
                        {evaluation.reasoning}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-muted-foreground py-8">
                    <p>Evaluation has not been performed yet.</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><MessageSquare className="h-5 w-5"/> Reviewer Comments</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-6">
                        {proposal.comments.map(comment => (
                            <div key={comment.id} className="flex gap-4">
                                <Avatar>
                                    <AvatarImage src={comment.reviewer.avatarUrl} />
                                    <AvatarFallback>{comment.reviewer.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <div className="flex justify-between items-center">
                                        <p className="font-semibold">{comment.reviewer.name}</p>
                                        <p className="text-xs text-muted-foreground">{format(new Date(comment.createdAt), "PPp")}</p>
                                    </div>
                                    <p className="text-sm text-muted-foreground mt-1">{comment.comment}</p>
                                </div>
                            </div>
                        ))}
                        {proposal.comments.length === 0 && (
                            <p className="text-sm text-muted-foreground text-center">No comments yet.</p>
                        )}
                        <Separator />
                         <div className="flex gap-4">
                            <Avatar>
                                <AvatarImage src="/avatars/01.png" />
                                <AvatarFallback>BC</AvatarFallback>
                            </Avatar>
                            <div className="flex-1 space-y-2">
                                <Textarea placeholder="Add a comment... (Reviewer role required)" />
                                <Button size="sm">Post Comment</Button>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
          </div>

          <div className="grid auto-rows-max items-start gap-4 lg:gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Financials</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-2">
                  <div className="font-semibold">Budget</div>
                  <div className="text-3xl font-bold">
                    {formatCurrency(proposal.budget)}
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><File className="h-5 w-5"/> Document</CardTitle>
              </CardHeader>
              <CardContent>
                <Button className="w-full" variant="outline" asChild>
                    <Link href={latestVersion.fileUrl} target="_blank">
                        <Download className="mr-2 h-4 w-4"/>
                        Download PDF
                    </Link>
                </Button>
              </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><History className="h-5 w-5"/> Version History</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-3">
                        {proposal.versions.map(v => (
                            <li key={v.version} className="flex justify-between text-sm">
                                <span className="font-medium">Version {v.version}</span>
                                <span className="text-muted-foreground">{format(new Date(v.submittedAt), "PP")}</span>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><ClipboardList className="h-5 w-5"/> Analysis Scores</CardTitle>
                </CardHeader>
                <CardContent>
                    {evaluation ? (
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Star className="h-4 w-4 text-yellow-500" />
                                    <span className="font-medium text-sm">Novelty</span>
                                </div>
                                <span className="font-semibold">{evaluation.noveltyScore}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Zap className="h-4 w-4 text-blue-500" />
                                    <span className="font-medium text-sm">Feasibility</span>
                                </div>
                                <span className="font-semibold">{evaluation.technicalFeasibilityScore}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <ShieldCheck className="h-4 w-4 text-green-500" />
                                    <span className="font-medium text-sm">Compliance</span>
                                </div>
                                <span className="font-semibold">{evaluation.financialComplianceScore}</span>
                            </div>
                        </div>
                    ) : (
                        <p className="text-sm text-muted-foreground text-center">No scores available.</p>
                    )}
                </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}
