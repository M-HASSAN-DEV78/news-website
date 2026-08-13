import { useEffect, useState, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, Search, Pencil, Trash2, Zap, Star, TrendingUp } from "lucide-react";
import { articlesApi } from "../../api/articles";
import { categoriesApi } from "../../api/categories";
import DataTable from "../../components/ui/DataTable";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import Stamp from "../../components/ui/Stamp";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import { useDebounce } from "../../hooks/useDebounce";
import { useConfirm } from "../../hooks/useConfirm";
import { useToast } from "../../hooks/useToast";
import { useAuth } from "../../hooks/useAuth";
import { format } from "date-fns";

export default function ArticleListPage() {
  const [rows, setRows] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [category, setCategory] = useState("");
  const debouncedSearch = useDebounce(search);
  const { confirm, confirmProps } = useConfirm();
  const toast = useToast();
  const { user, hasRole } = useAuth();
  const navigate = useNavigate();

  const fetchArticles = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = { page, limit: 10 };
      if (debouncedSearch) params.search = debouncedSearch;
      if (status) params.status = status;
      if (category) params.category = category;
      // Authors can only see and manage their own articles (backend RBAC assumed;
      // we also scope the query client-side as a friendlier default view).
      if (hasRole("author") && !hasRole("editor", "superAdmin")) {
        params.author = user?._id;
      }
      const res = await articlesApi.list(params);
      setRows(res?.data ?? []);
      setPages(res?.meta?.totalPages ?? 1);
    } catch (err) {
      setError(err?.message || "Couldn't load articles.");
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch, status, category, hasRole, user]);

  useEffect(() => {
    categoriesApi.list().then((res) => setCategories(res?.data ?? [])).catch(() => {});
  }, []);

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles]);

  const handleDelete = async (article) => {
    const ok = await confirm({
      title: "Delete article?",
      description: `"${article.title?.en || article.title}" will be permanently removed. This can't be undone.`,
      confirmLabel: "Delete",
      tone: "danger",
    });
    if (!ok) return;
    try {
      await articlesApi.remove(article._id);
      toast.success("Article deleted.");
      fetchArticles();
    } catch (err) {
      toast.error(err);
    }
  };

  const columns = [
    {
      key: "title",
      header: "Article",
      render: (row) => (
        <button
          onClick={() => navigate(`/articles/${row._id}`)}
          className="flex items-center gap-3 text-left"
        >
          <div className="w-10 h-10 rounded bg-paper-200 overflow-hidden shrink-0">
            {row.featuredImage && (
              <img src={row.featuredImage} alt="" className="w-full h-full object-cover" />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-sm text-ink_text truncate max-w-xs">{row.title?.en || row.title}</p>
            <p className="text-xs text-slate-500 truncate max-w-xs">{row.category?.name?.en || "—"}</p>
          </div>
        </button>
      ),
    },
    {
      key: "flags",
      header: "Flags",
      render: (row) => (
        <div className="flex items-center gap-1.5 text-slate-400">
          {row.isBreaking && <Zap size={14} className="text-press-600" />}
          {row.isFeatured && <Star size={14} className="text-ink-700" />}
          {row.isTrending && <TrendingUp size={14} className="text-ink-700" />}
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (row) => <Stamp tone={row.publishStatus === "published" ? "published" : "draft"}>{row.publishStatus || row.status}</Stamp>,
    },
    {
      key: "author",
      header: "Author",
      render: (row) => <span className="text-sm text-slate-600">{row.author?.name || "—"}</span>,
    },
    {
      key: "date",
      header: "Updated",
      render: (row) => (
        <span className="text-xs font-mono text-slate-500">
          {row.updatedAt ? format(new Date(row.updatedAt), "d MMM yyyy") : "—"}
        </span>
      ),
    },
    {
      key: "actions",
      header: "",
      render: (row) => (
        <div className="flex items-center justify-end gap-1">
          <Link
            to={`/articles/${row._id}`}
            className="p-1.5 rounded hover:bg-paper-200 text-slate-500"
            aria-label="Edit"
          >
            <Pencil size={15} />
          </Link>
          <button
            onClick={() => handleDelete(row)}
            className="p-1.5 rounded hover:bg-paper-200 text-press-600"
            aria-label="Delete"
          >
            <Trash2 size={15} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2 flex-1 min-w-[200px] max-w-md">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <Input
              placeholder="Search articles…"
              className="pl-8"
              value={search}
              onChange={(e) => {
                setPage(1);
                setSearch(e.target.value);
              }}
            />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Select value={status} onChange={(e) => { setPage(1); setStatus(e.target.value); }} className="w-36">
            <option value="">All statuses</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </Select>
          <Select value={category} onChange={(e) => { setPage(1); setCategory(e.target.value); }} className="w-40">
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>{c.name?.en || c.name}</option>
            ))}
          </Select>
          <Link to="/articles/new">
            <Button icon={Plus}>New article</Button>
          </Link>
        </div>
      </div>

      <div className="bg-paper-100 border border-line rounded-lg shadow-card overflow-hidden">
        <DataTable
          columns={columns}
          rows={rows}
          loading={loading}
          error={error}
          onRetry={fetchArticles}
          page={page}
          pages={pages}
          onPageChange={setPage}
          emptyTitle="No articles yet"
          emptyDescription="Start writing and it'll show up here, ready to publish."
          emptyAction={
            <Link to="/articles/new">
              <Button icon={Plus} size="sm">New article</Button>
            </Link>
          }
        />
      </div>

      <ConfirmDialog {...confirmProps} />
    </div>
  );
}
