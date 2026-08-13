import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Newspaper,
  CheckCircle2,
  FileEdit,
  Zap,
  Star,
  TrendingUp,
  FolderTree,
  Users2,
} from "lucide-react";
import { dashboardApi } from "../../api/dashboard";
import { articlesApi } from "../../api/articles";
import { categoriesApi } from "../../api/categories";
import { usersApi } from "../../api/users";
import StatCard from "../../components/dashboard/StatCard";
import EditionStrip from "../../components/dashboard/EditionStrip";
import Card from "../../components/ui/Card";
import Stamp from "../../components/ui/Stamp";
import EmptyState from "../../components/ui/EmptyState";
import { useAuth } from "../../hooks/useAuth";
import { formatDistanceToNow } from "date-fns";

/**
 * Tries the convenience GET /dashboard/stats endpoint first (see api/dashboard.js).
 * If it's not implemented on the backend yet (404), falls back to deriving
 * the same numbers from /articles, /categories and /users so the page still
 * works against a stock Phase 2 backend.
 */
async function loadStats(hasUsersAccess) {
  try {
    const res = await dashboardApi.stats();
    return res?.data ?? res;
  } catch {
    const [articlesRes, categoriesRes, usersRes] = await Promise.all([
      articlesApi.list({ limit: 1000 }).catch(() => ({ data: [] })),
      categoriesApi.list().catch(() => ({ data: [] })),
      hasUsersAccess ? usersApi.list().catch(() => ({ data: [] })) : Promise.resolve({ data: [] }),
    ]);
    const articles = articlesRes?.data ?? [];
    const users = usersRes?.data ?? [];
    return {
      totalArticles: articles.length,
      published: articles.filter((a) => a.publishStatus === "published").length,
      drafts: articles.filter((a) => a.publishStatus === "draft").length,
      breaking: articles.filter((a) => a.isBreaking).length,
      featured: articles.filter((a) => a.isFeatured).length,
      trending: articles.filter((a) => a.isTrending).length,
      categories: (categoriesRes?.data ?? []).length,
      authors: users.filter((u) => u.role === "author").length,
      editors: users.filter((u) => u.role === "editor").length,
      totalUsers: users.length,
      recentArticles: [...articles]
        .sort((a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt))
        .slice(0, 6),
      recentActivity: [],
    };
  }
}

export default function DashboardPage() {
  const { user, hasRole } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    loadStats(hasRole("superAdmin")).then((data) => {
      if (mounted) {
        setStats(data);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, [hasRole]);

  const cards = [
    { label: "Total articles", value: stats?.totalArticles, icon: Newspaper, tone: "ink" },
    { label: "Published", value: stats?.published, icon: CheckCircle2, tone: "wire" },
    { label: "Drafts", value: stats?.drafts, icon: FileEdit, tone: "amber" },
    { label: "Breaking", value: stats?.breaking, icon: Zap, tone: "press" },
    { label: "Featured", value: stats?.featured, icon: Star, tone: "ink" },
    { label: "Trending", value: stats?.trending, icon: TrendingUp, tone: "ink" },
    { label: "Categories", value: stats?.categories, icon: FolderTree, tone: "ink" },
    { label: "Users", value: stats?.totalUsers, icon: Users2, tone: "ink" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-slate-500">Welcome back, {user?.name?.split(" ")[0] || "there"}.</p>
      </div>

      <EditionStrip stats={stats} loading={loading} />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {cards.map((c) => (
          <StatCard key={c.label} {...c} loading={loading} />
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <div className="px-5 py-4 border-b border-line flex items-center justify-between">
            <h3 className="font-display text-lg">Recent articles</h3>
            <Link to="/articles" className="text-xs font-mono uppercase tracking-wide text-slate-500 hover:text-ink_text">
              View all
            </Link>
          </div>
          <div className="divide-y divide-line">
            {loading &&
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="px-5 py-3.5 animate-pulse">
                  <div className="h-4 bg-paper-200 rounded w-2/3 mb-2" />
                  <div className="h-3 bg-paper-200 rounded w-1/3" />
                </div>
              ))}
            {!loading && (stats?.recentArticles?.length ?? 0) === 0 && (
              <EmptyState
                icon={Newspaper}
                title="No articles yet"
                description="Once articles are created, the latest ones show up here."
                action={
                  <Link to="/articles/new">
                    <span className="text-sm text-press-600 font-medium">Write the first one →</span>
                  </Link>
                }
              />
            )}
            {!loading &&
              stats?.recentArticles?.map((a) => (
                <Link
                  key={a._id}
                  to={`/articles/${a._id}`}
                  className="flex items-center justify-between px-5 py-3.5 hover:bg-paper-200/50"
                >
                  <div className="min-w-0">
                    <p className="text-sm text-ink_text truncate">{a.title?.en || a.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {a.updatedAt ? formatDistanceToNow(new Date(a.updatedAt), { addSuffix: true }) : ""}
                    </p>
                  </div>
                  <Stamp tone={a.status === "published" ? "published" : "draft"}>
                    {a.status || "draft"}
                  </Stamp>
                </Link>
              ))}
          </div>
        </Card>

        <Card>
          <div className="px-5 py-4 border-b border-line">
            <h3 className="font-display text-lg">Recent activity</h3>
          </div>
          <div className="divide-y divide-line">
            {(stats?.recentActivity?.length ?? 0) === 0 && !loading && (
              <EmptyState
                title="No activity yet"
                description="Actions across the desk will be logged here once the backend reports them."
              />
            )}
            {stats?.recentActivity?.map((item, i) => (
              <div key={item._id || i} className="px-5 py-3 text-sm">
                <p className="text-ink_text">{item.message}</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {item.at ? formatDistanceToNow(new Date(item.at), { addSuffix: true }) : ""}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
