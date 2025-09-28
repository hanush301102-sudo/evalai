
"use client";

import { useMemo } from "react";
import type { Proposal, ProposalStatus } from "@/lib/types";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { format, parseISO } from "date-fns";

const statusColors: Record<ProposalStatus, string> = {
  Submitted: "hsl(var(--chart-1))",
  "Under Review": "hsl(var(--chart-2))",
  "Revision Requested": "hsl(var(--chart-3))",
  Approved: "hsl(var(--chart-4))",
  Rejected: "hsl(var(--chart-5))",
};

export function AnalyticsCharts({ proposals }: { proposals: Proposal[] }) {
  const submissionsByMonth = useMemo(() => {
    const counts = proposals.reduce((acc, p) => {
      const month = format(parseISO(p.submittedAt), "MMM yyyy");
      acc[month] = (acc[month] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    return Object.entries(counts)
      .map(([month, total]) => ({ month, total }))
      .reverse();
  }, [proposals]);

  const proposalsByStatus = useMemo(() => {
    const counts = proposals.reduce((acc, p) => {
      acc[p.status] = (acc[p.status] || 0) + 1;
      return acc;
    }, {} as Record<ProposalStatus, number>);
    return Object.entries(counts).map(([name, value]) => ({
      name: name as ProposalStatus,
      value,
      fill: statusColors[name as ProposalStatus],
    }));
  }, [proposals]);

  const averageScoresByMonth = useMemo(() => {
    const scores = proposals.reduce((acc, p) => {
      const latestVersion = p.versions[p.versions.length - 1];
      if (latestVersion.evaluation) {
        const month = format(parseISO(p.submittedAt), "MMM yyyy");
        if (!acc[month]) {
          acc[month] = {
            month,
            novelty: [],
            feasibility: [],
            compliance: [],
          };
        }
        acc[month].novelty.push(latestVersion.evaluation.noveltyScore);
        acc[month].feasibility.push(latestVersion.evaluation.technicalFeasibilityScore);
        acc[month].compliance.push(latestVersion.evaluation.financialComplianceScore);
      }
      return acc;
    }, {} as Record<string, { month: string; novelty: number[]; feasibility: number[]; compliance: number[] }>);

    return Object.values(scores).map(group => ({
        month: group.month,
        "Novelty": group.novelty.reduce((a,b) => a+b, 0) / group.novelty.length,
        "Feasibility": group.feasibility.reduce((a,b) => a+b, 0) / group.feasibility.length,
        "Compliance": group.compliance.reduce((a,b) => a+b, 0) / group.compliance.length,
    })).reverse();
  }, [proposals]);

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
      <Card className="lg:col-span-4">
        <CardHeader>
          <CardTitle>Submissions Over Time</CardTitle>
        </CardHeader>
        <CardContent className="pl-2">
          <ChartContainer config={{}} className="min-h-[300px] w-full">
            <BarChart data={submissionsByMonth}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
              />
              <YAxis />
              <Tooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Bar dataKey="total" fill="hsl(var(--chart-1))" radius={4} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card className="lg:col-span-3">
        <CardHeader>
          <CardTitle>Proposals by Status</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{}}
            className="mx-auto aspect-square max-h-[300px]"
          >
            <PieChart>
              <Tooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Pie data={proposalsByStatus} dataKey="value" nameKey="name" innerRadius={60} label>
                 {proposalsByStatus.map((entry) => (
                    <Cell key={`cell-${entry.name}`} fill={entry.fill} />
                  ))}
              </Pie>
              <Legend />
            </PieChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card className="lg:col-span-7">
        <CardHeader>
          <CardTitle>Average Scores Over Time</CardTitle>
          <CardDescription>
            Trend of AI evaluation scores for submitted proposals.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={{}} className="min-h-[300px] w-full">
            <LineChart
              data={averageScoresByMonth}
              margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false}/>
              <XAxis dataKey="month" />
              <YAxis domain={[0, 100]} />
              <Tooltip content={<ChartTooltipContent indicator="line" />} />
              <Legend />
              <Line type="monotone" dataKey="Novelty" stroke="hsl(var(--chart-1))" />
              <Line type="monotone" dataKey="Feasibility" stroke="hsl(var(--chart-2))" />
              <Line type="monotone" dataKey="Compliance" stroke="hsl(var(--chart-3))" />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
