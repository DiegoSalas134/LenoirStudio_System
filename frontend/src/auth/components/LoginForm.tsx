import { useState, type SubmitEvent } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/atoms/Button";
import Input from "../../components/atoms/Input";
import FormField from "../../components/molecules/FormField";
import { getErrorMessage } from "../../config/errors";
import { login } from "../services/auth.service";

export default function LoginForm() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (username.trim().length < 3) {
      setError("Escribe tu usuario.");
      return;
    }
    if (password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres.");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      await login({ username: username.trim(), password });
      navigate("/admin", { replace: true });
    } catch (loginError) {
      setError(getErrorMessage(loginError));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-8">
      <FormField label="Usuario" htmlFor="username">
        <Input id="username" autoComplete="username" value={username} onChange={setUsername} />
      </FormField>

      <FormField label="Contraseña" htmlFor="password">
        <Input id="password" type="password" autoComplete="current-password" value={password} onChange={setPassword} />
      </FormField>

      {error && (
        <p role="alert" className="text-sm text-ink">
          {error}
        </p>
      )}

      <div>
        <Button type="submit" variant="dark" text={submitting ? "Entrando…" : "Entrar"} disabled={submitting} />
      </div>
    </form>
  );
}