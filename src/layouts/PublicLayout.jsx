import { Outlet, Link } from "react-router-dom";

/**
 * Public Layout
 * - Shared layout for customer-facing pages
 * - Header + container + footer
 */
export default function PublicLayout() {
  return (
    <div className="min-h-screen">
      {/* ============================
          Header
      ============================ */}
      <header className="sticky top-0 z-10 border-b border-bb-border bg-bb-cream/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-baseline gap-2">
            <span className="font-display text-xl">Bakery Bulochka</span>
            <span className="text-sm text-bb-mute">Home Bakery</span>
          </Link>

          <Link
            to="/checkout"
            className="rounded-xl border border-bb-border bg-white px-3 py-2 text-sm font-medium shadow-soft"
          >
            Checkout
          </Link>
        </div>
      </header>

      {/* ============================
          Main
      ============================ */}
      <main className="mx-auto max-w-5xl px-4 py-10">
        <Outlet />
      </main>

      {/* ============================
          Footer
      ============================ */}
      <footer className="border-t border-bb-border bg-white">
        <div className="mx-auto max-w-5xl px-4 py-6 text-center text-sm text-bb-mute">
          © {new Date().getFullYear()} Bakery Bulochka • Built with React + Vite + Tailwind
        </div>
      </footer>
    </div>
  );
}
