import { Outlet, Link } from "react-router-dom";

/**
 * Public Layout
 * - Shared layout for customer-facing pages
 * - Header + container + footer
 * - Fix: keep blur but isolate it so overlays (cart drawer) render correctly
 */
export default function PublicLayout() {
  return (
    <div className="min-h-screen">
      {/* ============================
          Header
      ============================ */}
      <header className="sticky top-0 z-10 border-b border-bb-border">
        {/* Background layer (blur lives here) */}
        <div className="absolute inset-0 bg-bb-cream/80 backdrop-blur" />

        {/* Content layer */}
        <div className="relative">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
           <Link to="/" className="flex items-center gap-3">
  <img
    src="/src/assets/bakery-logo-mark.png"
    alt="Bakery Bulochka"
    className="h-15 w-15 object-contain rounded-full bg-white/60 p-1 shadow-soft"

  />

  <div className="leading-tight">
    <div className="font-display text-xl tracking-wide text-bb-cocoa">
      Bakery Bulochka
    </div>
    <div className="text-[11px] uppercase tracking-[0.18em] text-bb-mute">
      Home Bakery
    </div>
  </div>
</Link>


            <nav className="flex items-center gap-2 text-sm">
              <Link
  to="/"
  className="rounded-full px-4 py-2 text-sm font-semibold text-bb-cocoa/90 hover:bg-white/70 hover:text-bb-cocoa transition"
>
  Home
</Link>

<Link
  to="/menu"
  className="rounded-full px-4 py-2 text-sm font-semibold text-bb-cocoa/90 hover:bg-white/70 hover:text-bb-cocoa transition"
>
  Menu
</Link>



              <Link
  to="/checkout"
  className="
    rounded-full
    bg-bb-gold
    text-bb-cocoa
    px-5 py-2
    text-sm font-semibold
    shadow-md
    transition-all duration-200
    hover:bg-bb-jam hover:text-white
    hover:-translate-y-[2px]
    hover:shadow-lg
  "
>
  Checkout
</Link>

            </nav>
          </div>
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
