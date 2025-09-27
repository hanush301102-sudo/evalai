import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { BarChart2 } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Analytics</h1>
        <p className="text-muted-foreground">Insights into proposal submissions and evaluations.</p>
      </div>
      <Card className="min-h-[400px] flex flex-col items-center justify-center text-center">
        <CardHeader>
          <div className="mx-auto bg-muted p-4 rounded-full">
            <BarChart2 className="h-10 w-10 text-muted-foreground" />
          </div>
          <CardTitle className="mt-4">Analytics Dashboard Coming Soon</CardTitle>
          <CardDescription>
            We are building powerful analytics tools to help you visualize trends, <br/>
            track performance, and gain deeper insights into the evaluation process.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Stay tuned for updates!</p>
        </CardContent>
      </Card>
    </div>
  );
}
