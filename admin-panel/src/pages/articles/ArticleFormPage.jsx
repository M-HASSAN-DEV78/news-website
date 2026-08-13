import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { articlesApi } from "../../api/articles";
import { categoriesApi } from "../../api/categories";
import ArticleForm from "../../components/articles/ArticleForm";
import FullScreenLoader from "../../components/ui/FullScreenLoader";
import ErrorState from "../../components/ui/ErrorState";

export default function ArticleFormPage() {
  const { id } = useParams();
  const isNew = !id || id === "new";
  const [article, setArticle] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(!isNew);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const catRes = await categoriesApi.list();
      setCategories(catRes?.data ?? []);
      if (!isNew) {
        const res = await articlesApi.get(id);
        setArticle(res?.data ?? res);
      }
    } catch (err) {
      setError(err?.message || "Couldn't load this article.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (loading) return <FullScreenLoader label="Loading article…" />;
  if (error) return <ErrorState message={error} onRetry={load} />;

  return <ArticleForm article={article} categories={categories} />;
}
