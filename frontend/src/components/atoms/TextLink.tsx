type TextLinkProps = {
  text: string;
  href: string;
  tone?: "dark" | "light";
  newTab?: boolean;
};

const tones = {
  // for dark backgrounds
  dark: "border-pebble text-pebble hover:border-white hover:text-white",
  // for ivory backgrounds
  light: "border-charcoal text-charcoal hover:border-ink hover:text-ink",
};

export default function TextLink({ text, href, tone = "dark", newTab = false }: TextLinkProps) {
  return (
    <a
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noreferrer" : undefined}
      className={`border-b pb-0.5 text-[10px] font-medium uppercase tracking-[0.2em] transition-colors ${tones[tone]}`}
    >
      {text}
    </a>
  );
}