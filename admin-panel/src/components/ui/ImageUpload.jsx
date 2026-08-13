import { useRef, useState } from "react";
import { Upload, X, Loader2 } from "lucide-react";
import { uploadsApi } from "../../api/uploads";
import { useToast } from "../../hooks/useToast";

export default function ImageUpload({ value, onChange, label, aspect = "aspect-video" }) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const toast = useToast();

  const handleFile = async (file) => {
    if (!file) return;
    setUploading(true);
    setProgress(0);
    try {
      const res = await uploadsApi.upload(file, setProgress);
      const url = res?.data?.url || res?.url;
      onChange?.(url);
    } catch (err) {
      toast.error(err);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      {label && <span className="block text-xs font-medium text-slate-600 mb-1.5">{label}</span>}
      {value ? (
        <div className={`relative ${aspect} rounded border border-line overflow-hidden bg-paper-200 group`}>
          <img src={value} alt="" className="w-full h-full object-cover" />
          <button
            type="button"
            onClick={() => onChange?.("")}
            className="absolute top-2 right-2 p-1.5 rounded-full bg-ink-950/70 text-white opacity-0 group-hover:opacity-100 transition-opacity"
            aria-label="Remove image"
          >
            <X size={14} />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className={`w-full ${aspect} rounded border border-dashed border-line flex flex-col items-center justify-center gap-2 text-slate-500 hover:border-ink-700 hover:text-ink_text transition-colors bg-paper-200/40`}
        >
          {uploading ? (
            <>
              <Loader2 size={20} className="animate-spin" />
              <span className="text-xs font-mono">{progress}%</span>
            </>
          ) : (
            <>
              <Upload size={18} />
              <span className="text-xs">Click to upload</span>
            </>
          )}
        </button>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
    </div>
  );
}
