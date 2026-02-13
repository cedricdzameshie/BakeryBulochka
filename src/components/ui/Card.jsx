export default function Card({ className = "", ...props }) {
  return (
    <div
      className={[
        "rounded-2xl border border-bb-border p-5 shadow-soft",
        "bg-gradient-to-b from-white to-bb-cream/40",
        "backdrop-blur-[2px]",
        className,
      ].join(" ")}
      {...props}
    />
  );
}
