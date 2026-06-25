"use client";

import Link from "next/link";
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
} from "recharts";
import { FileText, Eye, Users, TrendingUp, Plus, Newspaper, Image } from "lucide-react";
import { AdminCard } from "@/components/admin/AdminCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAdminData } from "@/hooks/use-admin-data";
import type { AnalyticsData, NewsArticle } from "@/types";
import { formatDate } from "@/lib/utils";

const COLORS = ["#E8750A", "#1A365D", "#FFD700", "#4CAF50", "#2196F3"];

export default function DashboardPage() {
  const { data: analytics, loading: analyticsLoading } = useAdminData<AnalyticsData>("analytics");
  const { data: news, loading: newsLoading } = useAdminData<NewsArticle[]>("news");

  const recentNews = news?.slice(0, 5) ?? [];

  if (analyticsLoading || newsLoading) {
    return <div className="text-muted-foreground">Loading dashboard...</div>;
  }

  const totalViews = analytics?.pageViews?.reduce((sum, p) => sum + p.views, 0) ?? 0;
  const totalVisitors = analytics?.visitors?.reduce((sum, v) => sum + v.count, 0) ?? 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Welcome to your content management system</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <AdminCard title="Total Visitors" value={totalVisitors.toLocaleString()} icon={Users} trend={{ value: 12, label: "vs last month" }} />
        <AdminCard title="Page Views" value={totalViews.toLocaleString()} icon={Eye} trend={{ value: 8, label: "vs last month" }} />
        <AdminCard title="Published Articles" value={news?.filter((n) => n.published).length ?? 0} icon={Newspaper} />
        <AdminCard title="Traffic Growth" value="+15%" icon={TrendingUp} trend={{ value: 15, label: "this month" }} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Visitors</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={analytics?.visitors ?? []}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tickFormatter={(d) => d.slice(5)} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="count" stroke="#E8750A" strokeWidth={2} name="Visitors" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Traffic Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={analytics?.trafficSources ?? []}
                  dataKey="percentage"
                  nameKey="source"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={(props) => {
                    const entry = props as { source?: string; percentage?: number };
                    return `${entry.source ?? ""}: ${entry.percentage ?? 0}%`;
                  }}
                >
                  {(analytics?.trafficSources ?? []).map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Popular Pages</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analytics?.popularPages ?? []}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="page" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="views" fill="#1A365D" name="Views" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {recentNews.map((article) => (
                <li key={article.id} className="flex items-center justify-between text-sm border-b pb-2 last:border-0">
                  <div>
                    <p className="font-medium">{article.title}</p>
                    <p className="text-muted-foreground">{formatDate(article.date)} · {article.category}</p>
                  </div>
                  <span className={article.published ? "text-green-600" : "text-yellow-600"}>
                    {article.published ? "Published" : "Draft"}
                  </span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-2 sm:grid-cols-2">
            <Button asChild variant="outline" className="justify-start">
              <Link href="/admin/news"><FileText className="mr-2 h-4 w-4" />New Article</Link>
            </Button>
            <Button asChild variant="outline" className="justify-start">
              <Link href="/admin/gallery"><Image className="mr-2 h-4 w-4" />Add Gallery</Link>
            </Button>
            <Button asChild variant="outline" className="justify-start">
              <Link href="/admin/events"><Plus className="mr-2 h-4 w-4" />New Event</Link>
            </Button>
            <Button asChild variant="outline" className="justify-start">
              <Link href="/admin/media"><Image className="mr-2 h-4 w-4" />Upload Media</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
