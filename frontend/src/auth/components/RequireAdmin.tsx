import { useEffect, useState, type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { getMe } from "../services/auth.service";

type RequireAdminProps = {
  children: ReactNode;
};

type SessionStatus = "loading" | "allowed" | "denied";

export default function RequireAdmin({ children }: RequireAdminProps) {
  const [status, setStatus] = useState<SessionStatus>("loading");

  useEffect(() => {
    getMe()
      .then(() => setStatus("allowed"))
      .catch(() => setStatus("denied"));
  }, []);

  if (status === "loading") {
    return <p className="bg-ivory p-8 text-sm text-charcoal">Verificando sesión…</p>;
  }

  if (status === "denied") {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}