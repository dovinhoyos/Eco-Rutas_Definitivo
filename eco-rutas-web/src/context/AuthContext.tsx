import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { api } from "@/lib/api";

type User = { id: number; email: string; fullName?: string };
type AuthCtx = {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (
    email: string,
    password: string,
    fullName?: string
  ) => Promise<void>;
  logout: () => Promise<void>;
};
const Ctx = createContext<AuthCtx>(null as any);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token)
      api<User>("/auth/me")
        .then(setUser)
        .catch(() => localStorage.removeItem("token"));
  }, []);

  async function login(email: string, password: string) {
    const res = await api<{ user: User; token: { value: string } }>(
      "/auth/login",
      {
        method: "POST",
        body: JSON.stringify({ email, password }),
      }
    );
    localStorage.setItem("token", res.token.value);
    setUser(res.user);
  }

  async function register(email: string, password: string, fullName?: string) {
    const res = await api<{ user: User; token: { value: string } }>(
      "/auth/register",
      {
        method: "POST",
        body: JSON.stringify({ email, password, fullName }),
      }
    );
    localStorage.setItem("token", res.token.value);
    setUser(res.user);
  }

  async function logout() {
    await api("/auth/logout", { method: "POST" });
    localStorage.removeItem("token");
    setUser(null);
  }

  return (
    <Ctx.Provider value={{ user, login, register, logout }}>
      {children}
    </Ctx.Provider>
  );
}
export const useAuth = () => useContext(Ctx);
