import { Outlet, Link } from "react-router-dom";

/**
 * AdminLayout
 * - Shared layout for admin pages
 * - Simple sidebar shell
 */
export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 md:grid-cols-[240px_1fr]">
        <aside className="h-fit rounded-2xl border border-bb-border p-4 shadow-soft">
          <div className="font-display text-lg">Admin</div>
          <p className="mt-1 text-sm text-bb-mute">Orders • Products • Settings</p>

          <nav className="mt-6 flex flex-col gap-2 text-sm">
            <Link to="/admin" className="rounded-xl px-3 py-2 hover:bg-bb-cream">
              Dashboard
            </Link>
            <Link to="/admin/orders" className="rounded-xl px-3 py-2 hover:bg-bb-cream">
              Orders
            </Link>
            <Link to="/admin/products" className="rounded-xl px-3 py-2 hover:bg-bb-cream">
              Products
            </Link>
            <Link to="/admin/settings" className="rounded-xl px-3 py-2 hover:bg-bb-cream">
              Settings
            </Link>
          </nav>
        </aside>

        <main className="rounded-2xl border border-bb-border p-6 shadow-soft">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
