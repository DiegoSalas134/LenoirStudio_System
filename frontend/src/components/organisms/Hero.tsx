import Button from "../atoms/Button";
import Logo from "../atoms/Logo";
import TextLink from "../atoms/TextLink";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="flex min-h-screen flex-col items-center justify-center bg-carbon px-6 text-center"
    >
      <h1>
        <Logo />
      </h1>
      <p className="mt-4 font-serif text-xl italic text-white sm:text-2xl">Estudio de uñas</p>
      <div className="mt-12 flex flex-col items-center gap-6">
        <Button text="Realizar Cotización" href="#reservar" />
        <TextLink text="Administración" href="/admin" />
      </div>
    </section>
  );
}