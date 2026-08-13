import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../ui/Input";
import Textarea from "../ui/Textarea";
import Select from "../ui/Select";
import Button from "../ui/Button";
import Card from "../ui/Card";
import ImageUpload from "../ui/ImageUpload";
import RichTextEditor from "./RichTextEditor";
import { slugify } from "../../utils/slugify";
import { estimateReadTime } from "../../utils/readTime";
import { useToast } from "../../hooks/useToast";
import { articlesApi } from "../../api/articles";
import { Save, Send, Eye, Zap, Star, TrendingUp } from "lucide-react";

const emptyArticle = {
  title: { en: "", ur: "" },
  excerpt: { en: "", ur: "" },
  content: { en: "", ur: "" },
  slug: "",
  category: "",
  tags: "",
  featuredImage: "",
  seo: { metaTitle: "", metaDescription: "" },
  readTime: "",
  publishDate: "",
  status: "draft",
  isFeatured: false,
  isBreaking: false,
  isTrending: false,
};

/** Merges a possibly-partial article from the API into the form's full shape. */
function toFormState(article) {
  if (!article) return emptyArticle;
  return {
    ...emptyArticle,
    ...article,
    title: { en: article.title || "", ur: article.titleUrdu || "" },
    excerpt: { en: article.excerpt || "", ur: article.excerptUrdu || "" },
    content: { en: article.content || "", ur: article.contentUrdu || "" },
    category: article.category?._id || article.category || "",
    tags: Array.isArray(article.tags) ? article.tags.join(", ") : article.tags || "",
    seo: { metaTitle: article.seo?.metaTitle || "", metaDescription: article.seo?.metaDescription || "" },
    publishDate: article.publishedAt ? article.publishedAt.slice(0, 10) : "",
    status: article.publishStatus || article.status || "draft",
  };
}

export default function ArticleForm({ article, categories = [] }) {
  const isEdit = Boolean(article?._id);
  const [form, setForm] = useState(() => toFormState(article));
  const [lang, setLang] = useState("en");
  const [slugTouched, setSlugTouched] = useState(isEdit);
  const [saving, setSaving] = useState(null); // 'draft' | 'published' | null
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const toast = useToast();

  useEffect(() => {
    setForm(toFormState(article));
  }, [article]);

  useEffect(() => {
    if (!slugTouched) {
      setForm((f) => ({ ...f, slug: slugify(f.title.en) }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form.title.en, slugTouched]);

  const set = (path, val) => {
    setForm((f) => {
      const next = { ...f };
      if (path.includes(".")) {
        const [a, b] = path.split(".");
        next[a] = { ...next[a], [b]: val };
      } else {
        next[path] = val;
      }
      return next;
    });
  };

  const validate = () => {
    const errs = {};
    if (!form.title.en.trim()) errs["title.en"] = "English title is required.";
    if (!form.category) errs.category = "Choose a category.";
    if (!form.slug.trim()) errs.slug = "Slug is required.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const buildPayload = (status) => {
    const readTime = form.readTime || estimateReadTime(form.content.en || form.content.ur);
    return {
      title: form.title.en,
      titleUrdu: form.title.ur,
      excerpt: form.excerpt.en,
      excerptUrdu: form.excerpt.ur,
      content: form.content.en,
      contentUrdu: form.content.ur,
      slug: form.slug,
      category: form.category,
      tags: form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      featuredImage: form.featuredImage,
      imageAlt: form.imageAlt,
      readTime: Number(readTime) || 1,
      publishedAt: form.publishDate ? new Date(form.publishDate).toISOString() : undefined,
      publishStatus: status,
      isFeatured: form.isFeatured,
      isBreaking: form.isBreaking,
      isTrending: form.isTrending,
    };
  };

  const handleSave = async (status) => {
    if (!validate()) {
      toast.error("Fix the highlighted fields first.");
      return;
    }
    setSaving(status);
    try {
      const payload = buildPayload(status);
      if (isEdit) {
        await articlesApi.update(article._id, payload);
        toast.success(status === "published" ? "Published." : "Draft saved.");
      } else {
        const res = await articlesApi.create(payload);
        toast.success(status === "published" ? "Published." : "Draft saved.");
        const newId = res?.data?._id || res?._id;
        if (newId) navigate(`/articles/${newId}`, { replace: true });
      }
    } catch (err) {
      toast.error(err);
    } finally {
      setSaving(null);
    }
  };

  const flagButtons = useMemo(
    () => [
      { key: "isBreaking", label: "Breaking", icon: Zap },
      { key: "isFeatured", label: "Featured", icon: Star },
      { key: "isTrending", label: "Trending", icon: TrendingUp },
    ],
    []
  );

  return (
    <div className="grid lg:grid-cols-3 gap-5 pb-24 lg:pb-0">
      <div className="lg:col-span-2 space-y-4">
        <Card className="p-5">
          <div className="flex items-center gap-1 mb-4 border border-line rounded w-fit p-0.5">
            {["en", "ur"].map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                className={`px-3 py-1 text-xs font-mono uppercase tracking-wide rounded ${
                  lang === l ? "bg-ink-900 text-paper" : "text-slate-500 hover:text-ink_text"
                }`}
              >
                {l === "en" ? "English" : "اردو"}
              </button>
            ))}
          </div>

          {lang === "en" ? (
            <div className="space-y-4">
              <Input
                label="Title (English)"
                value={form.title.en}
                onChange={(e) => set("title.en", e.target.value)}
                error={errors["title.en"]}
                placeholder="Headline goes here"
              />
              <Textarea
                label="Excerpt (English)"
                rows={2}
                value={form.excerpt.en}
                onChange={(e) => set("excerpt.en", e.target.value)}
                placeholder="One or two sentences for previews and social cards"
              />
              <div>
                <span className="block text-xs font-medium text-slate-600 mb-1.5">Content (English)</span>
                <RichTextEditor
                  value={form.content.en}
                  onChange={(html) => set("content.en", html)}
                  placeholder="Write the story…"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <Input
                label="عنوان (Urdu)"
                dir="rtl"
                value={form.title.ur}
                onChange={(e) => set("title.ur", e.target.value)}
                placeholder="یہاں سرخی لکھیں"
              />
              <Textarea
                label="خلاصہ (Urdu excerpt)"
                dir="rtl"
                rows={2}
                value={form.excerpt.ur}
                onChange={(e) => set("excerpt.ur", e.target.value)}
              />
              <div>
                <span className="block text-xs font-medium text-slate-600 mb-1.5">مواد (Urdu content)</span>
                <RichTextEditor
                  value={form.content.ur}
                  onChange={(html) => set("content.ur", html)}
                  dir="rtl"
                  placeholder="یہاں مضمون لکھیں…"
                />
              </div>
            </div>
          )}
        </Card>

        <Card className="p-5">
          <h3 className="font-display text-base mb-3">SEO</h3>
          <div className="space-y-4">
            <Input
              label="Meta title"
              value={form.seo.metaTitle}
              onChange={(e) => set("seo.metaTitle", e.target.value)}
              placeholder="Defaults to the article title"
            />
            <Textarea
              label="Meta description"
              rows={2}
              value={form.seo.metaDescription}
              onChange={(e) => set("seo.metaDescription", e.target.value)}
              placeholder="Shown in search results — aim for under 160 characters"
            />
          </div>
        </Card>
      </div>

      <div className="space-y-4">
        <Card className="p-5 space-y-3">
          <h3 className="font-display text-base">Publish</h3>
          <div className="flex flex-wrap gap-2">
            {flagButtons.map((f) => {
              const active = form[f.key];
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => set(f.key, !active)}
                  className={`flex items-center gap-1.5 text-xs font-mono uppercase tracking-wide px-2.5 py-1.5 rounded border transition-colors ${
                    active
                      ? "bg-press-600 text-white border-press-600"
                      : "border-line text-slate-500 hover:text-ink_text"
                  }`}
                >
                  <f.icon size={13} /> {f.label}
                </button>
              );
            })}
          </div>
          <Input
            label="Publish date"
            type="date"
            value={form.publishDate}
            onChange={(e) => set("publishDate", e.target.value)}
          />
          <div className="flex flex-col gap-2 pt-1">
            <Button
              icon={Send}
              loading={saving === "published"}
              disabled={saving !== null}
              onClick={() => handleSave("published")}
            >
              Publish
            </Button>
            <Button
              variant="outline"
              icon={Save}
              loading={saving === "draft"}
              disabled={saving !== null}
              onClick={() => handleSave("draft")}
            >
              Save draft
            </Button>
            {isEdit && form.slug && (
              <Button
                variant="ghost"
                icon={Eye}
                type="button"
                onClick={() => window.open(`/preview/${form.slug}`, "_blank")}
              >
                Preview
              </Button>
            )}
          </div>
        </Card>

        <Card className="p-5 space-y-4">
          <h3 className="font-display text-base">Details</h3>
          <Select
            label="Category"
            value={form.category}
            error={errors.category}
            onChange={(e) => set("category", e.target.value)}
          >
            <option value="">Select a category</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name?.en || c.name}
              </option>
            ))}
          </Select>
          <Input
            label="Slug"
            value={form.slug}
            error={errors.slug}
            onChange={(e) => {
              setSlugTouched(true);
              set("slug", slugify(e.target.value));
            }}
          />
          <Input
            label="Tags"
            value={form.tags}
            onChange={(e) => set("tags", e.target.value)}
            hint="Comma separated"
            placeholder="politics, elections, karachi"
          />
          <Input
            label="Read time (minutes)"
            type="number"
            min={1}
            value={form.readTime}
            onChange={(e) => set("readTime", e.target.value)}
            hint="Leave blank to auto-estimate from the content"
          />
        </Card>

        <Card className="p-5">
          <ImageUpload
            label="Featured image"
            value={form.featuredImage}
            onChange={(url) => set("featuredImage", url)}
          />
        </Card>
      </div>
    </div>
  );
}
