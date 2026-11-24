type ButtonProps = {
  text: string;
  href?: string;
  type?: "button" | "submit" | "reset";
  variant?: "light" | "dark";
  disabled?: boolean;
  onClick?: () => void;
};

const base =
  "inline-block border px-8 py-3 text-center text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 disabled:pointer-events-none disabled:opacity-40";

const variants = {
  // for dark backgrounds
  light: "border-white text-white hover:bg-white hover:text-carbon",
  // for ivory backgrounds
  dark: "border-ink text-ink hover:bg-ink hover:text-ivory",
};

export default function Button({
  text,
  href,
  type = "button",
  variant = "light",
  disabled = false,
  onClick,
}: ButtonProps) {
  const className = `${base} ${variants[variant]}`;

  if (href) {
    return (
      <a href={href} className={className}>
        {text}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={className}>
      {text}
    </button>
  );
}