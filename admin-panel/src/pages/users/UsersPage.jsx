import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, KeyRound, Power } from "lucide-react";
import { usersApi } from "../../api/users";
import DataTable from "../../components/ui/DataTable";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import Stamp from "../../components/ui/Stamp";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import { useConfirm } from "../../hooks/useConfirm";
import { useToast } from "../../hooks/useToast";
import { useAuth } from "../../hooks/useAuth";

const emptyForm = { name: "", email: "", role: "author", password: "" };

export default function UsersPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const { confirm, confirmProps } = useConfirm();
  const toast = useToast();
  const { user: me } = useAuth();

  const fetchAll = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await usersApi.list();
      setRows(res?.data ?? []);
    } catch (err) {
      setError(err?.message || "Couldn't load users.");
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
    setModalOpen(true);
  };

  const openEdit = (row) => {
    setEditing(row);
    setForm({ name: row.name, email: row.email, role: row.role, password: "" });
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (!form.name.trim() || !form.email.trim()) {
      toast.error("Name and email are required.");
      return;
    }
    setSaving(true);
    try {
      if (editing) {
        const { password: _password, ...rest } = form;
        await usersApi.update(editing._id, rest);
        toast.success("User updated.");
      } else {
        if (!form.password) {
          toast.error("Set a temporary password for the new user.");
          setSaving(false);
          return;
        }
        await usersApi.create(form);
        toast.success("User created.");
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
      title: "Delete user?",
      description: `${row.name} will lose access immediately. This can't be undone.`,
      confirmLabel: "Delete",
      tone: "danger",
    });
    if (!ok) return;
    try {
      await usersApi.remove(row._id);
      toast.success("User deleted.");
      fetchAll();
    } catch (err) {
      toast.error(err);
    }
  };

  const toggleActive = async (row) => {
    try {
      await usersApi.setActive(row._id, !row.isActive);
      toast.success(row.isActive ? "User deactivated." : "User activated.");
      fetchAll();
    } catch (err) {
      toast.error(err);
    }
  };

  const handleResetPassword = async (row) => {
    const ok = await confirm({
      title: "Reset password?",
      description: `${row.name} will need to use a new temporary password to sign in.`,
      confirmLabel: "Reset",
      tone: "default",
    });
    if (!ok) return;
    try {
      const res = await usersApi.resetPassword(row._id);
      toast.success(res?.data?.tempPassword ? `Temporary password: ${res.data.tempPassword}` : "Password reset.");
    } catch (err) {
      toast.error(err);
    }
  };

  const columns = [
    {
      key: "name",
      header: "User",
      render: (row) => (
        <div>
          <p className="text-sm text-ink_text">{row.name}</p>
          <p className="text-xs text-slate-500">{row.email}</p>
        </div>
      ),
    },
    {
      key: "role",
      header: "Role",
      render: (row) => <span className="text-xs font-mono uppercase tracking-wide text-slate-600">{row.role}</span>,
    },
    {
      key: "status",
      header: "Status",
      render: (row) => <Stamp tone={row.isActive ? "active" : "inactive"}>{row.isActive ? "Active" : "Inactive"}</Stamp>,
    },
    {
      key: "actions",
      header: "",
      render: (row) => (
        <div className="flex items-center justify-end gap-1">
          <button onClick={() => handleResetPassword(row)} className="p-1.5 rounded hover:bg-paper-200 text-slate-500" aria-label="Reset password">
            <KeyRound size={15} />
          </button>
          <button
            onClick={() => toggleActive(row)}
            disabled={row._id === me?._id}
            className="p-1.5 rounded hover:bg-paper-200 text-slate-500 disabled:opacity-30"
            aria-label="Toggle active"
          >
            <Power size={15} />
          </button>
          <button onClick={() => openEdit(row)} className="p-1.5 rounded hover:bg-paper-200 text-slate-500" aria-label="Edit">
            <Pencil size={15} />
          </button>
          <button
            onClick={() => handleDelete(row)}
            disabled={row._id === me?._id}
            className="p-1.5 rounded hover:bg-paper-200 text-press-600 disabled:opacity-30"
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
      <div className="flex items-center justify-end">
        <Button icon={Plus} onClick={openCreate}>New user</Button>
      </div>

      <div className="bg-paper-100 border border-line rounded-lg shadow-card overflow-hidden">
        <DataTable
          columns={columns}
          rows={rows}
          loading={loading}
          error={error}
          onRetry={fetchAll}
          emptyTitle="No team members yet"
          emptyDescription="Add editors and authors to start building out the newsroom."
          emptyAction={<Button icon={Plus} size="sm" onClick={openCreate}>New user</Button>}
        />
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? "Edit user" : "New user"}
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} loading={saving}>{editing ? "Save changes" : "Create user"}</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input label="Full name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
          <Input label="Email" type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
          <Select label="Role" value={form.role} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}>
            <option value="author">Author</option>
            <option value="editor">Editor</option>
            <option value="superAdmin">Super Admin</option>
          </Select>
          {!editing && (
            <Input
              label="Temporary password"
              type="text"
              value={form.password}
              onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
              hint="Share this with the new user so they can sign in and change it."
            />
          )}
        </div>
      </Modal>

      <ConfirmDialog {...confirmProps} />
    </div>
  );
}
