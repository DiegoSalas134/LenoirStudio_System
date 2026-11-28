import LoginForm from "../auth/components/LoginForm";
import TextLink from "../components/atoms/TextLink";

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-ivory px-8 py-16 text-ink">
      <div className="w-full max-w-sm">
        <h1 className="font-serif text-4xl font-normal leading-[1.15]">Administración</h1>
        <div className="mt-12">
          <LoginForm />
        </div>
        <div className="mt-12">
          <TextLink text="Volver al sitio" href="/" tone="light" />
        </div>
      </div>
    </main>
  );
}