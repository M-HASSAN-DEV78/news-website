import { Link } from "react-router-dom";
import Button from "../components/ui/Button";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-paper px-4 text-center">
      <span className="font-mono text-xs tracking-widest uppercase text-slate-400">404</span>
      <h1 className="font-display text-2xl">Page not found</h1>
      <p className="text-sm text-slate-500 max-w-sm">The page you're looking for doesn't exist or moved.</p>
      <Link to="/"><Button variant="outline">Back to dashboard</Button></Link>
    </div>
  );
}
