import { useEffect, useMemo, useState } from "react";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import QtyControl from "../../components/ui/QtyControl";

/**
 * MENU_DATA
 */
const MENU_DATA = [
  {
    id: "sourdough",
    title: "Sourdough",
    note: "Fermented naturally. Timing may vary based on baking schedule.",
    items: [
      {
        type: "family",
        name: "Sourdough Bread Loaf",
        desc: "Classic sourdough loaf with a crisp crust and soft interior.",
        allergens: ["Wheat"],
        options: [
          { label: "Plain", price: 12 },
          { label: "With inclusions", price: 15 },
        ],
        inclusions: ["Everything seasoning", "Jalapeño-cheddar", "Cranberry-pecan"],
      },
      {
        type: "family",
        name: "Mini Sourdough Loaf",
        desc: "A smaller loaf — perfect for gifting or smaller households.",
        allergens: ["Wheat"],
        options: [
          { label: "Plain", price: 6 },
          { label: "With inclusions", price: 8 },
        ],
        inclusions: ["Everything seasoning", "Jalapeño-cheddar", "Cranberry-pecan"],
      },
      {
        type: "family",
        name: "Sourdough Bagels (4-pack)",
        desc: "Hand-shaped bagels. Flavor options may vary.",
        allergens: ["Wheat"],
        options: [
          { label: "Plain", price: 10 },
          { label: "With inclusions", price: 12 },
        ],
        inclusions: ["Everything seasoning", "Sesame", "Poppy", "Cinnamon-raisin", "Jalapeño-cheddar"],
      },
    ],
  },
  {
    id: "focaccia",
    title: "Focaccia",
    note: "Olive oil base with toppings that rotate.",
    items: [
      {
        type: "family",
        name: "Sourdough Focaccia (9x13 sheet)",
        desc: "Soft, airy focaccia with a sourdough base.",
        allergens: ["Wheat"],
        options: [
          { label: "Plain — Full", price: 20 },
          { label: "Plain — Half", price: 11 },
          { label: "With inclusions — Full", price: 25 },
          { label: "With inclusions — Half", price: 13 },
        ],
        inclusions: [
          "Jalapeño-onion-cheddar",
          "Tomato-onion-cheddar",
          "Brown sugar-cinnamon glazed apple",
          "Sea salt–rosemary–garlic",
        ],
      },
    ],
  },
  {
    id: "shio-pan",
    title: "Shio Pan",
    note: "Japanese salt bread — buttery, soft, and lightly salted.",
    items: [
      {
        type: "family",
        name: "Shio Pan",
        desc: "Choose a style below. Pricing is per piece.",
        allergens: ["Wheat", "Dairy"],
        pricingRule: "singles_3_then_2_5",
        variants: [{ name: "Classic" }, { name: "Custom request (notes)" }],
      },
    ],
  },
  {
    id: "doughnuts",
    title: "Doughnuts",
    note: "Limited availability — check for dates and pickup windows.",
    items: [
      {
        type: "family",
        name: "Korean Twisted Doughnuts",
        desc: "Light, chewy, and lightly sweet. Great with coffee or tea.",
        allergens: ["Wheat", "Dairy"],
        options: [
          { label: "1 for", price: 3 },
          { label: "2 for", price: 5 },
        ],
      },
    ],
  },
  {
    id: "loaves",
    title: "Loaves",
    note: "Great for breakfast, gifting, or dessert.",
    items: [
      {
        type: "single",
        name: "Banana Bread (Pecan & Raisin)",
        desc: "Moist banana bread loaf with pecan and raisin.",
        allergens: ["Wheat", "Egg", "Dairy", "Tree nuts"],
        price: 15,
      },
    ],
  },
  {
    id: "cookies",
    title: "Cookies",
    note: "Flavors rotate. Custom requests are welcome.",
    items: [
      {
        type: "family",
        name: "Cookies",
        desc: "Choose flavors below. Pricing is per cookie.",
        allergens: ["Wheat", "Egg", "Dairy"],
        pricingRule: "singles_3_then_2_5",
        variants: [
          { name: "Triple Chocolate" },
          { name: "White Chocolate Matcha" },
          { name: "Chocolate Chip" },
          { name: "Oatmeal Raisin" },
          { name: "Peanut Butter Chocolate Chip" },
          { name: "Snickerdoodle" },
          { name: "Pretzel Chocolate" },
          { name: "Seasonal / Custom Request" },
        ],
      },
    ],
  },
  {
    id: "muffins",
    title: "Muffins",
    note: "Rotating flavors based on what’s fresh.",
    items: [
      {
        type: "family",
        name: "Muffins",
        desc: "Choose a flavor. Pricing is per muffin.",
        allergens: ["Wheat", "Egg", "Dairy"],
        pricingRule: "singles_3_then_2_5",
        variants: [
          { name: "Banana Chocolate Chip" },
          { name: "Blueberry Streusel" },
          { name: "Chocolate Chip" },
          { name: "Seasonal / Custom Request" },
        ],
      },
    ],
  },
];

/**
 * Helpers
 */
function money(n) {
  if (typeof n !== "number") return n;
  return `$${n.toFixed(2).replace(".00", "")}`;
}

function singlesRuleUnitPrice(qty) {
  return qty === 1 ? 3 : 2.5;
}

function singlesRuleTotal(qty) {
  if (!qty || qty < 1) return 0;
  if (qty === 1) return 3;
  return 2.5 * qty;
}

function optionMentionsInclusions(label) {
  return typeof label === "string" && label.toLowerCase().includes("with inclusions");
}

/**
 * InclusionRow
 */
function InclusionRow({ optionLabel, inclusionLabel, unitPrice, onAdd, maxQty = 50 }) {
  const [qty, setQty] = useState(1);
  const total = useMemo(() => unitPrice * qty, [unitPrice, qty]);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-bb-border bg-white p-3">
      <div className="min-w-48">
        <div className="text-sm font-semibold">{inclusionLabel}</div>
        <div className="text-xs text-bb-mute">
          {optionLabel} • {money(unitPrice)} each
        </div>
      </div>

      <QtyControl qty={qty} setQty={setQty} max={maxQty} />

      <div className="text-right">
        <div className="text-xs font-semibold text-bb-cocoa">Total</div>
        <div className="text-base font-semibold">{money(total)}</div>
      </div>

      <Button
        variant="cta"
        className="w-full sm:w-auto"
        onClick={() => onAdd({ qty, total })}
      >
        Add
      </Button>
    </div>
  );
}


/**
 * VariantRow
 */
function VariantRow({ label, onAdd, maxQty = 50 }) {
  const [qty, setQty] = useState(1);
  const total = useMemo(() => singlesRuleTotal(qty), [qty]);
  const unit = useMemo(() => singlesRuleUnitPrice(qty), [qty]);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-bb-border bg-white p-3">
      <div className="min-w-48">
        <div className="text-sm font-semibold">{label}</div>
        <div className="text-xs text-bb-mute">
          {qty === 1 ? `${money(unit)} each (single)` : `${money(unit)} each`}
        </div>
      </div>

      <QtyControl qty={qty} setQty={setQty} max={maxQty} />

      <div className="text-right">
        <div className="text-xs font-semibold text-bb-cocoa">Total</div>
        <div className="text-base font-semibold">{money(total)}</div>
      </div>

      <Button
  variant="cta"
  className="w-full sm:w-auto rounded-xl shadow-md hover:shadow-lg active:scale-[0.98]"
  onClick={() => onAdd({ qty, total })}
>
  Add to Order
</Button>


    </div>
  );
}

/**
 * StandardItemCard
 */

function StandardItemCard({ item, onAddLineItem, openKey, toggleOpen, cardKey }) {
  const isOpen = openKey === cardKey;

  const [qty, setQty] = useState(1);

  const defaultOption = item.options?.[0]?.label ?? null;
  const [selectedOption, setSelectedOption] = useState(defaultOption);

  const unitPrice = useMemo(() => {
    if (typeof item.price === "number") return item.price;

    if (item.options?.length && selectedOption) {
      const opt = item.options.find((o) => o.label === selectedOption);
      return opt?.price ?? 0;
    }

    return 0;
  }, [item.price, item.options, selectedOption]);

  const total = useMemo(() => unitPrice * qty, [unitPrice, qty]);

  const showInclusionPicker =
    Boolean(item.inclusions?.length) &&
    Boolean(item.options?.length) &&
    Boolean(selectedOption) &&
    optionMentionsInclusions(selectedOption);

  const canAdd = Boolean(typeof item.price === "number" || item.options?.length);

  
return (
  <Card className="h-fit flex flex-col gap-3">
    <div className="aspect-[16/10] w-full rounded-xl border border-bb-border bg-bb-cream" />

    {/* Header */}
    <div className="flex items-start justify-between gap-3">
      <div className="space-y-1">
        <div className="text-lg font-semibold">{item.name}</div>
        <p className="text-sm text-bb-mute">{item.desc}</p>
      </div>

       <Button
  variant={isOpen ? "secondary" : "cta"}
  className="shrink-0 rounded-full px-4 transition-all duration-200"
  onClick={() => toggleOpen(cardKey)}
>
  {isOpen ? "Close" : "Customize"}
</Button>
    </div>

    {/* Collapsed vs Expanded */}
    {isOpen ? (
      <>
        {/* OPTIONS */}
        {item.options?.length ? (
          <div className="space-y-2">
            <div className="text-xs font-semibold text-bb-cocoa">Pricing</div>
            <div className="flex flex-wrap gap-2">
              {item.options.map((opt) => {
                const active = opt.label === selectedOption;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setSelectedOption(opt.label)}
                    className={[
                      "rounded-xl border px-3 py-2 text-xs font-semibold",
                      active
                        ? "border-bb-cocoa bg-bb-cream"
                        : "border-bb-border bg-white hover:bg-bb-cream",
                    ].join(" ")}
                  >
                    {opt.label}{" "}
                    <span className="ml-1 text-bb-mute">
                      {money(opt.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        {/* INCLUSIONS */}
        {showInclusionPicker ? (
          <div className="space-y-2">
            <div className="text-xs font-semibold text-bb-cocoa">
              Pick an inclusion
            </div>

            <div className="space-y-2">
              {item.inclusions.map((inc) => (
                <InclusionRow
                  key={`${selectedOption}_${inc}`}
                  optionLabel={selectedOption}
                  inclusionLabel={inc}
                  unitPrice={unitPrice}
                  onAdd={({ qty: q, total: t }) => {
                    onAddLineItem({
                      product: item.name,
                      option: selectedOption,
                      inclusion: inc,
                      qty: q,
                      unitPrice,
                      total: t,
                    });
                  }}
                />
              ))}

              <InclusionRow
                optionLabel={selectedOption}
                inclusionLabel="Custom request (notes)"
                unitPrice={unitPrice}
                onAdd={({ qty: q, total: t }) => {
                  onAddLineItem({
                    product: item.name,
                    option: selectedOption,
                    inclusion: "Custom request (notes)",
                    qty: q,
                    unitPrice,
                    total: t,
                  });
                }}
              />
            </div>

            <div className="text-xs text-bb-mute">
              If you pick “Custom request”, add details in{" "}
              <span className="font-semibold text-bb-cocoa">
                Order Notes
              </span>.
            </div>
          </div>
        ) : null}

        {/* NORMAL ADD BLOCK */}
        {!showInclusionPicker && canAdd ? (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-bb-border bg-white p-3">
            <div className="space-y-1">
              <div className="text-xs font-semibold text-bb-cocoa">
                Quantity
              </div>
              <QtyControl qty={qty} setQty={setQty} max={50} />
            </div>

            <div className="text-right">
              <div className="text-xs font-semibold text-bb-cocoa">
                Total
              </div>
              <div className="text-lg font-semibold">
                {money(total)}
              </div>
            </div>

            <Button
              variant="cta"
              className="w-full sm:w-auto"
              onClick={() => {
                onAddLineItem({
                  product: item.name,
                  option: selectedOption,
                  qty,
                  unitPrice,
                  total,
                });
              }}
            >
              Add to order
            </Button>
          </div>
        ) : null}
      </>
    ) : (
      <div className="text-xs text-bb-mute">
        Tap{" "}
        <span className="font-semibold text-bb-cocoa">
          Customize
        </span>{" "}
        to choose options & quantity.
      </div>
    )}

    {/* ALLERGENS */}
    {item.allergens?.length ? (
      <div className="text-xs text-bb-mute">
        <span className="font-semibold text-bb-cocoa">
          Allergens:
        </span>{" "}
        {item.allergens.join(", ")}
      </div>
    ) : null}
  </Card>
);
}


/**
 * VariantBuilderCard: cookies/muffins/shio pan (Accordion + Carousel)
 */
function VariantBuilderCard({ item, onAddLineItem, openKey, toggleOpen, cardKey }) {
  const isOpen = openKey === cardKey;

  return (
    <Card className="flex flex-col gap-3">
      {/* image */}
      <div className="aspect-[16/10] w-full rounded-xl border border-bb-border bg-bb-cream" />

     {/* header */}
<div className="space-y-3">
  <div className="flex items-start justify-between gap-3">
    <div className="space-y-1">
      <div className="text-xl font-semibold tracking-tight">{item.name}</div>
      <p className="text-sm text-bb-mute leading-snug">{item.desc}</p>
    </div>

    <Button
  variant={isOpen ? "secondary" : "cta"}
  className="shrink-0 rounded-full px-4 transition-all duration-200"
  onClick={() => toggleOpen(cardKey)}
>
  {isOpen ? "Close" : "Customize"}
</Button>

  </div>

  <div className="inline-flex items-center gap-2 rounded-full border border-bb-border bg-bb-cream/70 px-3 py-1 text-[11px] font-semibold text-bb-cocoa">
    <span className="inline-block h-2 w-2 rounded-full bg-bb-jam" />
    <span>
      $3 for 1 item, then <span className="font-bold">$2.50</span> each for 2+
    </span>
  </div>
</div>


      {/* expanded */}
      {isOpen ? (
        <VariantCarousel
          itemName={item.name}
          variants={item.variants ?? []}
          onAddLineItem={onAddLineItem}
          pricingRule={item.pricingRule}
        />
      ) : null}

      {item.allergens?.length ? (
        <div className="text-xs text-bb-mute">
          <span className="font-semibold text-bb-cocoa">Allergens:</span>{" "}
          {item.allergens.join(", ")}
        </div>
      ) : null}
    </Card>
  );
}


function VariantCarousel({ itemName, variants, onAddLineItem, pricingRule }) {
  const [qtyByName, setQtyByName] = useState(() => {
    const init = {};
    for (const v of variants) init[v.name] = 1;
    return init;
  });

  const setQty = (name, next) => {
    setQtyByName((prev) => ({ ...prev, [name]: next }));
  };

  return (
    <div className="mt-2">
      <div className="text-xs font-semibold text-bb-cocoa">Choose a flavor</div>

      <div className="mt-2 -mx-1 overflow-x-auto">
        <div className="flex snap-x snap-mandatory gap-3 px-1 pb-2">
          {variants.map((v) => {
            const qty = qtyByName[v.name] ?? 1;
            const total = singlesRuleTotal(qty);
            const unitPrice = singlesRuleUnitPrice(qty);

            return (
              <div
                key={v.name}
                className="w-[280px] shrink-0 snap-start rounded-2xl border border-bb-border bg-white p-3 shadow-soft"
              >
                <div className="aspect-[16/10] w-full rounded-xl border border-bb-border bg-bb-cream" />

                <div className="mt-3 flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold">{v.name}</div>
                    <div className="text-xs text-bb-mute">
                      {qty === 1
                        ? `${money(unitPrice)} each (single)`
                        : `${money(unitPrice)} each`}
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-xs font-semibold text-bb-cocoa">Total</div>
                    <div className="text-base font-semibold">{money(total)}</div>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between gap-3">
                  <QtyControl qty={qty} setQty={(n) => setQty(v.name, n)} max={50} />

                  <Button
                    variant="cta"
                    className="min-w-[88px]"
                    onClick={() =>
                      onAddLineItem({
                        product: itemName,
                        variant: v.name,
                        qty,
                        pricingRule,
                        unitPrice,
                        total,
                      })
                    }
                  >
                    Add
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-1 text-[11px] text-bb-mute">Tip: swipe left/right to browse flavors.</div>
    </div>
  );
}

export default function Menu() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderNotes, setOrderNotes] = useState("");

  const [openKey, setOpenKey] = useState(null); // only one card open at a time

const toggleOpen = (key) => {
  setOpenKey((prev) => (prev === key ? null : key));
};


  useEffect(() => {
    console.log("CART STATE CHANGED:", cart);
  }, [cart]);

  const addLineItem = (lineItem) => {
    const id =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}_${Math.random().toString(16).slice(2)}`;

    setCart((prev) => [...prev, { id, ...lineItem }]);
  };

  const removeLineItem = (id) => {
    setCart((prev) => prev.filter((x) => x.id !== id));
  };

  const cartTotal = useMemo(() => cart.reduce((sum, li) => sum + (li.total || 0), 0), [cart]);

  return (
    <div className="space-y-8">
     
     {/* Header */}
<header className="space-y-3">
 <div className="inline-flex items-center gap-2 rounded-full border border-bb-border bg-white/70 px-4 py-1.5 text-xs font-semibold text-bb-cocoa shadow-soft backdrop-blur">
  <span className="inline-block h-2 w-2 rounded-full bg-bb-jam" />
  Small Batch • Crafted with Care
</div>


  <h1 className="font-display text-4xl tracking-tight sm:text-5xl">
    Menu
  </h1>

  <p className="max-w-2xl text-sm leading-relaxed text-bb-mute">
    Menu is public. Checkout requires an access code. Always include allergy notes when ordering.
  </p>

  <div className="h-[1px] w-full max-w-3xl bg-gradient-to-r from-transparent via-[rgba(31,26,23,0.18)] to-transparent" />
</header>


      {/* Category nav */}
      <div className="flex flex-wrap gap-2">
        {MENU_DATA.map((cat) => (
          <a
  key={cat.id}
  href={`#${cat.id}`}
  className="
    rounded-full
    bg-bb-gold
    text-bb-cocoa
    px-5 py-2
    text-sm font-semibold
    shadow-soft
    transition-all duration-200
    hover:bg-bb-jam hover:text-white
    hover:-translate-y-[2px]
    active:translate-y-0
  "
>
  {cat.title}
</a>

        ))}
      </div>

    {/* CATEGORY SECTIONS */}
{MENU_DATA.map((cat) => {
  const isSingle = cat.items.length === 1;

  return (
    <section key={cat.id} id={cat.id} className="scroll-mt-28 space-y-3">
      <div className="space-y-1">
        <h2 className="font-display text-2xl">{cat.title}</h2>
        {cat.note ? <p className="text-sm text-bb-mute">{cat.note}</p> : null}
      </div>

      <div
        className={[
          "grid gap-4 items-start",
          isSingle ? "sm:grid-cols-1" : "sm:grid-cols-2",
        ].join(" ")}
      >
        {cat.items.map((item) => {
          const isVariantBuilder =
            item.pricingRule === "singles_3_then_2_5" &&
            Array.isArray(item.variants) &&
            item.variants.length > 0;

          const cardKey = `${cat.id}:${item.name}`;

          return (
            <div key={cardKey} className={isSingle ? "sm:max-w-2xl sm:mx-auto w-full" : ""}>
              {isVariantBuilder ? (
                <VariantBuilderCard
                  cardKey={cardKey}
                  item={item}
                  onAddLineItem={addLineItem}
                  openKey={openKey}
                  toggleOpen={toggleOpen}
                />
              ) : (
                <StandardItemCard
                  cardKey={cardKey}
                  item={item}
                  onAddLineItem={addLineItem}
                  openKey={openKey}
                  toggleOpen={toggleOpen}
                />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
})}


      {/* Floating Cart Button */}
      <div className="fixed bottom-6 right-6 z-[99999]">
        <Button
          variant="cta"
          onClick={() => setIsCartOpen(true)}
          className="relative flex items-center gap-3 rounded-2xl px-4 py-3 shadow-2xl ring-2 ring-bb-border/70"
        >
          <span className="inline-block h-3 w-3 rounded-full bg-bb-jam" />

          <div className="text-left leading-tight">
            <div className="text-sm font-semibold">Cart</div>
            <div className="text-xs opacity-90">
              {cart.length} item{cart.length === 1 ? "" : "s"} • {money(cartTotal)}
            </div>
          </div>

          <div className="ml-2 rounded-full bg-white/20 px-2 py-1 text-xs font-bold text-white">
            {cart.length}
          </div>
        </Button>
      </div>

      {/* Cart Drawer */}
      {isCartOpen ? (
        <div className="fixed inset-0 z-[99999] pointer-events-auto">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setIsCartOpen(false)}
            aria-hidden="true"
          />

          <div
            className="absolute right-0 top-0 h-full w-full max-w-md bg-white p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Cart"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl">Your Order</h3>
              <Button variant="secondary" onClick={() => setIsCartOpen(false)}>
                Close
              </Button>
            </div>

            <div className="mt-4 space-y-3 overflow-auto pb-44 max-h-[calc(100vh-180px)]">
              {cart.length === 0 ? (
                <div className="rounded-2xl border border-bb-border bg-bb-cream p-4 text-sm text-bb-mute">
                  Your cart is empty.
                </div>
              ) : (
                cart.map((li) => (
                  <div key={li.id} className="rounded-2xl border border-bb-border bg-white p-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="font-semibold">{li.product}</div>
                        {li.variant ? (
                          <div className="text-xs text-bb-mute">Flavor: {li.variant}</div>
                        ) : null}
                        {li.option ? (
                          <div className="text-xs text-bb-mute">Option: {li.option}</div>
                        ) : null}
                        {li.inclusion ? (
                          <div className="text-xs text-bb-mute">Inclusion: {li.inclusion}</div>
                        ) : null}
                        <div className="text-xs text-bb-mute">Qty: {li.qty}</div>
                      </div>

                      <div className="text-right">
                        <div className="text-sm font-semibold">{money(li.total)}</div>
                        <button
                          type="button"
                          className="mt-2 text-xs font-semibold text-bb-jam underline"
                          onClick={() => removeLineItem(li.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}

              <div className="rounded-2xl border border-bb-border bg-white p-3">
                <div className="text-sm font-semibold">Order Notes / Allergies</div>
                <p className="mt-1 text-xs text-bb-mute">
                  Add allergy notes, custom requests, pickup notes, etc.
                </p>
                <textarea
                  className="mt-2 w-full rounded-xl border border-bb-border bg-white p-2 text-sm outline-none focus:ring-2 focus:ring-bb-cocoa/20"
                  rows={4}
                  value={orderNotes}
                  onChange={(e) => setOrderNotes(e.target.value)}
                  placeholder="Example: nut allergy • 2 apple focaccia, 1 jalapeño focaccia…"
                />
              </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 border-t border-bb-border bg-white p-4">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold">Total</div>
                <div className="text-lg font-semibold">{money(cartTotal)}</div>
              </div>

              <Button
                variant="cta"
                className="mt-3 w-full"
                onClick={() => console.log("CHECKOUT PAYLOAD:", { cart, orderNotes })}
              >
                Continue to checkout (coming next)
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
