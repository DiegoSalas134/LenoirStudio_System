import Button from "../atoms/Button";
import Logo from "../atoms/Logo";
import TextLink from "../atoms/TextLink";

type HeroProps = {
  onStartQuote: () => void;
};

export default function Hero({ onStartQuote }: HeroProps) {
  return (
    <section
      id="inicio"
      className="flex min-h-screen flex-col items-center justify-center bg-carbon px-6 text-center"
    >
      <h1>
        <Logo className="w-72 text-[#F3E7D5] sm:w-[32rem] md:w-[38rem]" />
      </h1>
      <p className="mt-4 font-serif text-xl italic text-white sm:text-2xl">Estudio de uñas</p>
      <div className="mt-12 flex flex-col items-center gap-6">
        <Button text="Realizar cotización" onClick={onStartQuote} />
        <TextLink text="Administración" href="/admin" />
      </div>
    </section>
  );
}