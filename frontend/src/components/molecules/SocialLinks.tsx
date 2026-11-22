import NavItem, { type NavItemData } from "../atoms/NavItem";

type SocialLinksProps = {
  items: NavItemData[];
};

export default function SocialLinks({ items }: SocialLinksProps) {
  return (
    <ul className="flex items-center gap-8">
      {items.map((item) => (
        <NavItem key={item.text} {...item} />
      ))}
    </ul>
  );
}