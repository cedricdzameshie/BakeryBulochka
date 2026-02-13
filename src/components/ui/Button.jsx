export default function Button({
  as: Component = "button",
  className = "",
  variant = "primary",
  type,
  ...props
}) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold " +
    "transition-colors duration-200 active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-black/10";

  const variants = {
    primary: "bg-bb-jam text-white hover:bg-bb-cocoa hover:text-white",
    secondary:
      "border border-bb-border bg-white/70 text-bb-cocoa hover:bg-bb-cream",
    ghost: "text-bb-cocoa hover:bg-bb-cream",
    cta: "bg-bb-gold text-bb-cocoa hover:bg-bb-jam hover:text-white shadow-md hover:shadow-lg active:scale-[0.98] transition-all duration-200"

  };

  return (
    <Component
      type={Component === "button" ? type ?? "button" : undefined}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
