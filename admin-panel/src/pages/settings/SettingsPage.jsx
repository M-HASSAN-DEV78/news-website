import { useEffect, useState } from "react";
import { settingsApi } from "../../api/settings";
import Card from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Textarea from "../../components/ui/Textarea";
import Button from "../../components/ui/Button";
import ImageUpload from "../../components/ui/ImageUpload";
import FullScreenLoader from "../../components/ui/FullScreenLoader";
import ErrorState from "../../components/ui/ErrorState";
import { useToast } from "../../hooks/useToast";
import { Save } from "lucide-react";

const empty = {
  siteName: "",
  logo: "",
  favicon: "",
  contact: { email: "", phone: "", address: "" },
  social: { facebook: "", twitter: "", instagram: "", youtube: "" },
  languages: "English, Urdu",
  footerText: "",
  seoDefaults: { metaTitle: "", metaDescription: "" },
};

export default function SettingsPage() {
  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const toast = useToast();

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await settingsApi.get();
      const data = res?.data ?? res;
      setForm({
        ...empty,
        ...data,
        contact: { ...empty.contact, ...data?.contact },
        social: { ...empty.social, ...data?.social },
        seoDefaults: { ...empty.seoDefaults, ...data?.seoDefaults },
        languages: Array.isArray(data?.languages) ? data.languages.join(", ") : data?.languages || empty.languages,
      });
    } catch (err) {
      setError(err?.message || "Couldn't load settings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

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

  const handleSave = async () => {
    setSaving(true);
    try {
      const payload = {
        ...form,
        languages: form.languages.split(",").map((l) => l.trim()).filter(Boolean),
      };
      await settingsApi.update(payload);
      toast.success("Settings saved.");
    } catch (err) {
      toast.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <FullScreenLoader label="Loading settings…" />;
  if (error) return <ErrorState message={error} onRetry={load} />;

  return (
    <div className="space-y-4 max-w-3xl">
      <Card className="p-5 space-y-4">
        <h3 className="font-display text-lg">Site identity</h3>
        <Input label="Website name" value={form.siteName} onChange={(e) => set("siteName", e.target.value)} />
        <div className="grid sm:grid-cols-2 gap-4">
          <ImageUpload label="Logo" value={form.logo} onChange={(url) => set("logo", url)} aspect="aspect-[3/1]" />
          <ImageUpload label="Favicon" value={form.favicon} onChange={(url) => set("favicon", url)} aspect="aspect-square" />
        </div>
        <Input label="Languages" value={form.languages} onChange={(e) => set("languages", e.target.value)} hint="Comma separated" />
      </Card>

      <Card className="p-5 space-y-4">
        <h3 className="font-display text-lg">Contact</h3>
        <Input label="Email" value={form.contact.email} onChange={(e) => set("contact.email", e.target.value)} />
        <Input label="Phone" value={form.contact.phone} onChange={(e) => set("contact.phone", e.target.value)} />
        <Textarea label="Address" rows={2} value={form.contact.address} onChange={(e) => set("contact.address", e.target.value)} />
      </Card>

      <Card className="p-5 space-y-4">
        <h3 className="font-display text-lg">Social links</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Facebook" value={form.social.facebook} onChange={(e) => set("social.facebook", e.target.value)} />
          <Input label="Twitter / X" value={form.social.twitter} onChange={(e) => set("social.twitter", e.target.value)} />
          <Input label="Instagram" value={form.social.instagram} onChange={(e) => set("social.instagram", e.target.value)} />
          <Input label="YouTube" value={form.social.youtube} onChange={(e) => set("social.youtube", e.target.value)} />
        </div>
      </Card>

      <Card className="p-5 space-y-4">
        <h3 className="font-display text-lg">Footer & SEO defaults</h3>
        <Textarea label="Footer text" rows={2} value={form.footerText} onChange={(e) => set("footerText", e.target.value)} />
        <Input label="Default meta title" value={form.seoDefaults.metaTitle} onChange={(e) => set("seoDefaults.metaTitle", e.target.value)} />
        <Textarea label="Default meta description" rows={2} value={form.seoDefaults.metaDescription} onChange={(e) => set("seoDefaults.metaDescription", e.target.value)} />
      </Card>

      <div className="flex justify-end">
        <Button icon={Save} onClick={handleSave} loading={saving}>Save settings</Button>
      </div>
    </div>
  );
}
