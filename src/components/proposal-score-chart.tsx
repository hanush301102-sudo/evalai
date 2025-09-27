"use client"

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  LineChart,
  Line,
} from "recharts"
import {
  ChartTooltipContent,
  ChartTooltip,
  ChartContainer,
} from "@/components/ui/chart";

interface ProposalScoreChartProps {
  data: any[];
  type?: 'bar' | 'line';
}

export function ProposalScoreChart({ data, type = 'bar' }: ProposalScoreChartProps) {
  const chartConfig = {
    total: {
      label: "Total",
      color: "hsl(var(--chart-1))",
    },
    desktop: {
      label: "Desktop",
      color: "hsl(var(--chart-1))",
    },
    mobile: {
      label: "Mobile",
      color: "hsl(var(--chart-2))",
    },
  };
  
  const ChartComponent = type === 'bar' ? BarChart : LineChart;
  const DataComponent = type === 'bar' ? Bar : Line;

  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <ChartComponent data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis
          dataKey={type === 'bar' ? 'month' : 'name'}
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          fontSize={12}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          fontSize={12}
          domain={type === 'bar' ? undefined : [0, 100]}
        />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent indicator={type === 'bar' ? 'dot' : 'line'} />}
        />
        <DataComponent dataKey={type === 'bar' ? 'total' : 'score'} fill="var(--color-desktop)" radius={type === 'bar' ? 4 : 0} />
      </ChartComponent>
    </ChartContainer>
  )
}
