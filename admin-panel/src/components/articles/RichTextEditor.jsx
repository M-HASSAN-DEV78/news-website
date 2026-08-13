import { useEffect, useRef } from "react";
import {
  Bold,
  Italic,
  Underline,
  Heading2,
  List,
  ListOrdered,
  Quote,
  Link2,
  Image as ImageIcon,
} from "lucide-react";
import { uploadsApi } from "../../api/uploads";
import { useToast } from "../../hooks/useToast";

const TOOLS = [
  { cmd: "bold", icon: Bold, label: "Bold" },
  { cmd: "italic", icon: Italic, label: "Italic" },
  { cmd: "underline", icon: Underline, label: "Underline" },
  { cmd: "formatBlock", arg: "H2", icon: Heading2, label: "Heading" },
  { cmd: "insertUnorderedList", icon: List, label: "Bulleted list" },
  { cmd: "insertOrderedList", icon: ListOrdered, label: "Numbered list" },
  { cmd: "formatBlock", arg: "BLOCKQUOTE", icon: Quote, label: "Quote" },
];

/**
 * A minimal, dependency-free rich text editor built on contentEditable +
 * execCommand. Deliberately simple: this is an internal CMS tool, not a
 * public-facing editor, so it favors reliability and small bundle size
 * over a full ProseMirror/Slate setup. Swap for one of those later if the
 * newsroom needs collaborative editing.
 */
export default function RichTextEditor({ value, onChange, dir = "ltr", placeholder }) {
  const ref = useRef(null);
  const toast = useToast();

  useEffect(() => {
    if (ref.current && ref.current.innerHTML !== (value || "")) {
      ref.current.innerHTML = value || "";
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const emitChange = () => {
    onChange?.(ref.current?.innerHTML || "");
  };

  const exec = (cmd, arg) => {
    ref.current?.focus();
    document.execCommand(cmd, false, arg);
    emitChange();
  };

  const handleLink = () => {
    const url = window.prompt("Link URL");
    if (!url) return;
    exec("createLink", url);
  };

  const handleImage = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const res = await uploadsApi.upload(file);
      const url = res?.data?.url || res?.url;
      if (url) exec("insertImage", url);
    } catch (err) {
      toast.error(err);
    }
  };

  return (
    <div className="border border-line rounded overflow-hidden bg-paper-100">
      <div className="flex items-center gap-0.5 border-b border-line px-1.5 py-1.5 bg-paper-200/60 flex-wrap">
        {TOOLS.map((t) => (
          <button
            key={t.label}
            type="button"
            title={t.label}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => exec(t.cmd, t.arg)}
            className="p-1.5 rounded hover:bg-paper-100 text-ink_text"
          >
            <t.icon size={15} />
          </button>
        ))}
        <button
          type="button"
          title="Link"
          onMouseDown={(e) => e.preventDefault()}
          onClick={handleLink}
          className="p-1.5 rounded hover:bg-paper-100 text-ink_text"
        >
          <Link2 size={15} />
        </button>
        <label
          title="Insert image"
          className="p-1.5 rounded hover:bg-paper-100 text-ink_text cursor-pointer"
        >
          <ImageIcon size={15} />
          <input type="file" accept="image/*" className="hidden" onChange={handleImage} />
        </label>
      </div>
      <div
        ref={ref}
        contentEditable
        dir={dir}
        onInput={emitChange}
        onBlur={emitChange}
        data-placeholder={placeholder}
        className="min-h-[220px] max-h-[480px] overflow-y-auto scrollbar-thin px-3.5 py-3 text-sm leading-relaxed focus:outline-none prose-editor"
        suppressContentEditableWarning
      />
      <style>{`
        .prose-editor:empty:before { content: attr(data-placeholder); color: #9AA0AC; }
        .prose-editor h2 { font-family: 'Source Serif 4', serif; font-size: 1.25rem; margin: 0.6em 0 0.3em; }
        .prose-editor blockquote { border-left: 3px solid #C4293A; padding-left: 0.75rem; color: #5B6472; margin: 0.5em 0; }
        .prose-editor ul { list-style: disc; padding-left: 1.4em; }
        .prose-editor ol { list-style: decimal; padding-left: 1.4em; }
        .prose-editor a { color: #C4293A; text-decoration: underline; }
        .prose-editor img { max-width: 100%; border-radius: 4px; margin: 0.5em 0; }
      `}</style>
    </div>
  );
}
