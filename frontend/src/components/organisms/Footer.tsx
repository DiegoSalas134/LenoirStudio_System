import ContactField from "../molecules/ContactField";
import SocialLinks from "../molecules/SocialLinks";

// Replace the placeholder values with the real contact data.
const fields = [
  { label: "Teléfono / WhatsApp", value: "+52 449 243 8866" },
  { label: "Correo", value: "Por definir" },
  { label: "Ubicación", value: "Alamo 406A, El Sol, 20030, Ags." },
  { label: "Horario", value: "10:00 - 13:00 -  " },
];

// Replace each href with the real profile URL.
const socials = [
  { text: "Instagram", href: "#" },
  { text: "TikTok", href: "https://www.tiktok.com/@lenoir__studio?lang=es" },
  { text: "WhatsApp", href: "#" },
];

export default function Footer() {
  return (
    <footer id="contacto" className="bg-graphite px-8 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-serif text-4xl font-normal leading-[1.15] text-white sm:text-5xl">Contacto</h2>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {fields.map((field) => (
            <ContactField key={field.label} {...field} />
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-8 border-t border-divider-dark pt-8">
          <SocialLinks items={socials} />
          <p className="text-[10px] uppercase tracking-[0.2em] text-pebble">
            © {new Date().getFullYear()} Le Noir Studio
          </p>
        </div>
      </div>
    </footer>
  );
}