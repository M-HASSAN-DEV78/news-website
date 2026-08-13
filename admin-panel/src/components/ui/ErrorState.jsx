import { AlertTriangle, RotateCw } from "lucide-react";
import Button from "./Button";

export default function ErrorState({ message = "Couldn't load this page.", onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6">
      <div className="w-12 h-12 rounded-full bg-press-600/10 flex items-center justify-center mb-4">
        <AlertTriangle size={20} className="text-press-600" strokeWidth={1.75} />
      </div>
      <h3 className="font-display text-lg text-ink_text mb-1">Something went wrong</h3>
      <p className="text-sm text-slate-500 max-w-sm mb-4">{message}</p>
      {onRetry && (
        <Button variant="outline" size="sm" icon={RotateCw} onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}
