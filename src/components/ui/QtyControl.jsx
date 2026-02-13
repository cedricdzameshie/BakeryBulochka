import Button from "./Button";

export default function QtyControl({ qty, setQty, min = 1, max = 50 }) {
  const safeQty = Number.isFinite(Number(qty)) ? Number(qty) : min;

  const dec = () => {
    const next = Math.max(min, safeQty - 1);
    setQty(next);
  };

  const inc = () => {
    const next = Math.min(max, safeQty + 1);
    setQty(next);
  };

  return (
    <div className="inline-flex items-center gap-2">
      <Button
        type="button"
        variant="secondary"
        className="h-9 px-3 py-0 text-xs"
        onClick={dec}
      >
        −
      </Button>

      <div className="min-w-[44px] rounded-xl border border-bb-border bg-white px-3 py-2 text-center text-xs font-semibold">
        {safeQty}
      </div>

      <Button
        type="button"
        variant="secondary"
        className="h-9 px-3 py-0 text-xs"
        onClick={inc}
      >
        +
      </Button>
    </div>
  );
}
