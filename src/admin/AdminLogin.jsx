import { Link } from "react-router-dom";

export default function AdminLogin() {
  return (
    <div>
      <h2 className="font-display text-2xl">Admin Login</h2>
      <p className="mt-2 text-bb-mute">Auth will be wired after Supabase setup.</p>

      <div className="mt-6">
        <Link to="/admin" className="rounded-xl bg-bb-jam px-4 py-2 text-sm font-semibold text-white">
          Continue (placeholder)
        </Link>
      </div>
    </div>
  );
}
