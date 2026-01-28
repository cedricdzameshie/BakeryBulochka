import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="rounded-2xl border border-bb-border bg-white p-6 shadow-soft">
      <p className="text-sm font-medium text-bb-jam">Order Request • Delivery or Pickup</p>

      <h1 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">
        Fresh shio pan, focaccia, cookies, muffins — and pavlova.
      </h1>

      <p className="mt-3 max-w-2xl text-bb-mute">
        Menu is public. Checkout requires an access code. Delivery requests are confirmed by the bakery.
        Allergy and sensitivity info is always supported.
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link
          to="/menu"
          className="rounded-xl bg-bb-jam px-5 py-3 text-center text-sm font-semibold text-white"
        >
          View Menu
        </Link>
        <Link
          to="/checkout"
          className="rounded-xl border border-bb-border bg-white px-5 py-3 text-center text-sm font-semibold"
        >
          Go to Checkout
        </Link>
      </div>
    </section>
  );
}
