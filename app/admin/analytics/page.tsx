"use client";

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminCard } from "@/components/admin/AdminCard";
import { useAdminData } from "@/hooks/use-admin-data";
import { Eye, Users, MousePointer, Globe } from "lucide-react";
import type { AnalyticsData } from "@/types";

const COLORS = ["#E8750A", "#1A365D", "#FFD700", "#4CAF50", "#2196F3", "#9C27B0"];

export default function AnalyticsPage() {
  const { data, loading } = useAdminData<AnalyticsData>("analytics");

  if (loading || !data) return <div>Loading...</div>;

  const totalVisitors = data.visitors.reduce((sum, v) => sum + v.count, 0);
  const totalViews = data.pageViews.reduce((sum, p) => sum + p.views, 0);
  const avgViews = Math.round(totalViews / (data.pageViews.length || 1));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="text-muted-foreground">Site analytics and traffic overview</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <AdminCard title="Total Visitors" value={totalVisitors.toLocaleString()} icon={Users} trend={{ value: 12, label: "vs last month" }} />
        <AdminCard title="Page Views" value={totalViews.toLocaleString()} icon={Eye} trend={{ value: 8, label: "vs last month" }} />
        <AdminCard title="Avg. Views/Page" value={avgViews.toLocaleString()} icon={MousePointer} />
        <AdminCard title="Traffic Sources" value={data.trafficSources.length} icon={Globe} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Visitor Trend</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={data.visitors}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tickFormatter={(d) => d.slice(5)} />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="count" stroke="#E8750A" fill="#E8750A" fillOpacity={0.2} name="Visitors" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Traffic Sources</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={data.trafficSources} dataKey="percentage" nameKey="source" cx="50%" cy="50%" outerRadius={100} label>
                  {data.trafficSources.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Page Views</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data.pageViews}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="page" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="views" fill="#1A365D" name="Views" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Popular Pages</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={data.popularPages}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="page" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="views" stroke="#FFD700" strokeWidth={2} name="Views" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
