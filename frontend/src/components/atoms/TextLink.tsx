type TextLinkProps = {
  text: string;
  href: string;
};

export default function TextLink({ text, href }: TextLinkProps) {
  return (
    <a
      href={href}
      className="border-b border-pebble pb-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-pebble transition-colors hover:border-white hover:text-white"
    >
      {text}
    </a>
  );
}