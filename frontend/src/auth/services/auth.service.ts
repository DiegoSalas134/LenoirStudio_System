import { client } from "../../config/axios";
import type { Admin, Credentials } from "../types/Auth";

// On success the backend sets an httpOnly cookie; the frontend never sees the token.
export const login = async (credentials: Credentials): Promise<void> => {
  await client.post("/admin/auth/login", credentials);
};

export const logout = async (): Promise<void> => {
  await client.post("/admin/auth/logout");
};

// Fails with 401 when there is no valid session.
export const getMe = async (): Promise<Admin> => {
  const { data } = await client.get<Admin>("/admin/auth/me");
  return data;
};