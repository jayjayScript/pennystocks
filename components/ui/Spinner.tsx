"use client";

export function Spinner({ className, size = "lg", ...props }: { className?: string; size?: "sm" | "lg"; }) {
  const sizeValue = size === "lg" ? 40 : 24;
  return (
    <div
      className={[
        "relative",
        "inline-block",
        size === "lg" && "spinner-lg",
        size === "sm" && "spinner-sm",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <svg
        className="spinner"
        viewBox="0 0 50 50"
        style={{ width: sizeValue, height: sizeValue }}
        aria-hidden="true"
      >
        <circle
          cx="25"
          cy="25"
          r="10"
          className="spinner-trail"
          style={{ transform: "rotate(0deg)" }}
        />
        <circle
          cx="25"
          cy="25"
          r="10"
          className="spinner-path"
          style={{ strokeDasharray: 1, strokeDashoffset: 1, transform: "rotate(0deg)" }}
        />
      </svg>
    </div>
  );
}