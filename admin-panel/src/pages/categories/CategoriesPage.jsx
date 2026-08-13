import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, EyeOff, Eye } from "lucide-react";
import { categoriesApi } from "../../api/categories";
import DataTable from "../../components/ui/DataTable";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import Input from "../../components/ui/Input";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import Stamp from "../../components/ui/Stamp";
import { slugify } from "../../utils/slugify";
import { useConfirm } from "../../hooks/useConfirm";
import { useToast } from "../../hooks/useToast";

const emptyForm = { name: { en: "", ur: "" }, slug: "" };

export default function CategoriesPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [slugTouched, setSlugTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const { confirm, confirmProps } = useConfirm();
  const toast = useToast();

  const fetchAll = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await categoriesApi.list();
      setRows(res?.data ?? []);
    } catch (err) {
      setError(err?.message || "Couldn't load categories.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setSlugTouched(false);
    setModalOpen(true);
  };

  const openEdit = (row) => {
    setEditing(row);
    setForm({ name: { en: row.name?.en || row.name || "", ur: row.name?.ur || "" }, slug: row.slug || "" });
    setSlugTouched(true);
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (!form.name.en.trim()) {
      toast.error("Category name is required.");
      return;
    }
    setSaving(true);
    try {
      const payload = {
        name: form.name.en,
        slug: form.slug,
      };
      if (editing) {
        await categoriesApi.update(editing._id, payload);
        toast.success("Category updated.");
      } else {
        await categoriesApi.create(payload);
        toast.success("Category created.");
      }
      setModalOpen(false);
      fetchAll();
    } catch (err) {
      toast.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (row) => {
    const ok = await confirm({
      title: "Delete category?",
      description: `"${row.name?.en || row.name}" will be removed. Articles in this category won't be deleted.`,
      confirmLabel: "Delete",
      tone: "danger",
    });
    if (!ok) return;
    try {
      await categoriesApi.remove(row._id);
      toast.success("Category deleted.");
      fetchAll();
    } catch (err) {
      toast.error(err);
    }
  };

  const toggleVisibility = async (row) => {
    try {
      const isVisible = row.isVisible === false ? true : false;
      await categoriesApi.setVisibility(row._id, isVisible);
      toast.success(isVisible ? "Category restored." : "Category hidden.");
      fetchAll();
    } catch (err) {
      toast.error(err);
    }
  };

  const columns = [
    {
      key: "name",
      header: "Category",
      render: (row) => (
        <div>
          <p className="text-sm text-ink_text">{row.name?.en || row.name || row.nameUrdu}</p>
          <p className="text-xs text-slate-500 font-mono">/{row.slug}</p>
        </div>
      ),
    },
    {
      key: "count",
      header: "Articles",
      render: (row) => <span className="text-sm text-slate-600 font-mono">{row.articleCount ?? "—"}</span>,
    },
    {
      key: "status",
      header: "Status",
      render: (row) => (
        <Stamp tone={row.isVisible === false ? "hidden" : "active"}>
          {row.isVisible === false ? "Hidden" : "Visible"}
        </Stamp>
      ),
    },
    {
      key: "actions",
      header: "",
      render: (row) => (
        <div className="flex items-center justify-end gap-1">
          <button onClick={() => toggleVisibility(row)} className="p-1.5 rounded hover:bg-paper-200 text-slate-500" aria-label="Toggle visibility">
            {row.isVisible === false ? <Eye size={15} /> : <EyeOff size={15} />}
          </button>
          <button onClick={() => openEdit(row)} className="p-1.5 rounded hover:bg-paper-200 text-slate-500" aria-label="Edit">
            <Pencil size={15} />
          </button>
          <button onClick={() => handleDelete(row)} className="p-1.5 rounded hover:bg-paper-200 text-press-600" aria-label="Delete">
            <Trash2 size={15} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-end">
        <Button icon={Plus} onClick={openCreate}>New category</Button>
      </div>

      <div className="bg-paper-100 border border-line rounded-lg shadow-card overflow-hidden">
        <DataTable
          columns={columns}
          rows={rows}
          loading={loading}
          error={error}
          onRetry={fetchAll}
          emptyTitle="No categories yet"
          emptyDescription="Create sections like Politics, Sports, or Business to organize articles."
          emptyAction={<Button icon={Plus} size="sm" onClick={openCreate}>New category</Button>}
        />
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? "Edit category" : "New category"}
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} loading={saving}>{editing ? "Save changes" : "Create category"}</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input
            label="Name (English)"
            value={form.name.en}
            onChange={(e) => {
              const en = e.target.value;
              setForm((f) => ({
                ...f,
                name: { ...f.name, en },
                slug: slugTouched ? f.slug : slugify(en),
              }));
            }}
          />
          <Input
            label="نام (Urdu)"
            dir="rtl"
            value={form.name.ur}
            onChange={(e) => setForm((f) => ({ ...f, name: { ...f.name, ur: e.target.value } }))}
          />
          <Input
            label="Slug"
            value={form.slug}
            onChange={(e) => {
              setSlugTouched(true);
              setForm((f) => ({ ...f, slug: slugify(e.target.value) }));
            }}
          />
        </div>
      </Modal>

      <ConfirmDialog {...confirmProps} />
    </div>
  );
}
