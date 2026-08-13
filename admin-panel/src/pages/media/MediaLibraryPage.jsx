import { useEffect, useRef, useState } from "react";
import { Upload, Trash2, Copy, Loader2 } from "lucide-react";
import { uploadsApi } from "../../api/uploads";
import EmptyState from "../../components/ui/EmptyState";
import ErrorState from "../../components/ui/ErrorState";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import Button from "../../components/ui/Button";
import Skeleton from "../../components/ui/Skeleton";
import { useConfirm } from "../../hooks/useConfirm";
import { useToast } from "../../hooks/useToast";
import { Image as ImageIcon } from "lucide-react";

export default function MediaLibraryPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef(null);
  const { confirm, confirmProps } = useConfirm();
  const toast = useToast();

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await uploadsApi.list();
      setItems(res?.data ?? []);
    } catch (err) {
      setError(err?.message || "Couldn't load the media library.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleUpload = async (fileList) => {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    setUploading(true);
    try {
      for (const file of files) {
        await uploadsApi.upload(file);
      }
      toast.success(files.length > 1 ? "Images uploaded." : "Image uploaded.");
      load();
    } catch (err) {
      toast.error(err);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (item) => {
    const ok = await confirm({
      title: "Delete image?",
      description: "If it's used in a published article, that article will show a broken image.",
      confirmLabel: "Delete",
      tone: "danger",
    });
    if (!ok) return;
    try {
      await uploadsApi.remove(item._id);
      toast.success("Image deleted.");
      setItems((prev) => prev.filter((i) => i._id !== item._id));
    } catch (err) {
      toast.error(err);
    }
  };

  const copyUrl = (url) => {
    navigator.clipboard?.writeText(url);
    toast.success("URL copied.");
  };

  return (
    <div className="space-y-4">
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleUpload(e.dataTransfer.files);
        }}
        className="border border-dashed border-line rounded-lg p-6 flex flex-col items-center justify-center gap-2 bg-paper-100"
      >
        {uploading ? (
          <Loader2 size={22} className="animate-spin text-slate-500" />
        ) : (
          <Upload size={22} className="text-slate-400" />
        )}
        <p className="text-sm text-slate-600">Drag images here, or</p>
        <Button size="sm" variant="outline" onClick={() => inputRef.current?.click()} loading={uploading}>
          Choose files
        </Button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => handleUpload(e.target.files)}
        />
      </div>

      {error && <ErrorState message={error} onRetry={load} />}

      {!error && loading && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {Array.from({ length: 10 }).map((_, i) => (
            <Skeleton key={i} className="aspect-square" />
          ))}
        </div>
      )}

      {!error && !loading && items.length === 0 && (
        <EmptyState icon={ImageIcon} title="No images yet" description="Uploaded images will appear here and can be reused across articles." />
      )}

      {!error && !loading && items.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {items.map((item) => (
            <div key={item._id} className="group relative aspect-square rounded border border-line overflow-hidden bg-paper-200">
              <img src={item.url} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-ink-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button
                  onClick={() => copyUrl(item.url)}
                  className="p-2 rounded-full bg-paper-100 text-ink_text"
                  aria-label="Copy URL"
                >
                  <Copy size={14} />
                </button>
                <button
                  onClick={() => handleDelete(item)}
                  className="p-2 rounded-full bg-paper-100 text-press-600"
                  aria-label="Delete"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog {...confirmProps} />
    </div>
  );
}
