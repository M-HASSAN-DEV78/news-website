import { Link } from "react-router-dom";
import { ShieldAlert } from "lucide-react";
import Button from "../components/ui/Button";

export default function ForbiddenPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-paper px-4 text-center">
      <ShieldAlert size={36} className="text-press-600" />
      <h1 className="font-display text-2xl">You don't have access to this page</h1>
      <p className="text-sm text-slate-500 max-w-sm">
        This area is limited to certain roles. If you think this is a mistake, ask a Super Admin to check your permissions.
      </p>
      <Link to="/"><Button variant="outline">Back to dashboard</Button></Link>
    </div>
  );
}
