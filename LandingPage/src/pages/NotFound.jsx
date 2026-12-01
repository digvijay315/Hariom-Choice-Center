import { Link } from "react-router-dom";
import { Home as HomeIcon } from "lucide-react";

export default function NotFound() {
  return (
    <div className="section container-x text-center space-y-4">
      <h1 className="font-heading text-5xl font-extrabold text-gradient">404</h1>
      <p className="text-base text-slate-600 dark:text-slate-400">यह पेज उपलब्ध नहीं है।</p>
      <Link to="/" className="btn-primary inline-flex">
        <HomeIcon className="h-4 w-4" /> होम पेज पर जाएँ
      </Link>
    </div>
  );
}
