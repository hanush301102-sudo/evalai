
'use client';

import { getProposals } from "@/lib/data";
import { AnalyticsCharts } from "@/components/analytics-charts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BarChart2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Proposal } from "@/lib/types";

export default function AnalyticsPage() {
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    getProposals().then(setProposals);
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null;
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Analytics</h1>
        <p className="text-muted-foreground">
          Insights into proposal submissions and evaluations.
        </p>
      </div>

      {proposals.length > 0 ? (
        <AnalyticsCharts proposals={proposals} />
      ) : (
        <Card className="min-h-[400px] flex flex-col items-center justify-center text-center">
          <CardHeader>
            <div className="mx-auto bg-muted p-4 rounded-full">
              <BarChart2 className="h-10 w-10 text-muted-foreground" />
            </div>
            <CardTitle className="mt-4">No Data for Analytics</CardTitle>
            <CardDescription>
              Submit a few proposals to start seeing analytical insights.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              The dashboard will appear here once there is data to analyze.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
