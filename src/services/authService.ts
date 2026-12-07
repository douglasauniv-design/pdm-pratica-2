import { AuthResponse, User } from "../types/User";
import api from "./api";

// Sessão = token + dados do usuário que o app guarda
export type Session = {
  token: string;
  user: User;
};

// Fica só com os campos que o app usa (o PocketBase devolve vários outros)
function toSession(data: AuthResponse): Session {
  return {
    token: data.token,
    user: { id: data.record.id, email: data.record.email, name: data.record.name },
  };
}

// POST: troca e-mail e senha por um token
export async function loginWithPassword(email: string, password: string): Promise<Session> {
  const response = await api.post<AuthResponse>("/api/collections/users/auth-with-password", {
    identity: email,
    password,
  });
  return toSession(response.data);
}

// POST: confere o token atual (que já vai no cabeçalho) e devolve um novo, com validade renovada
export async function refreshSession(): Promise<Session> {
  const response = await api.post<AuthResponse>("/api/collections/users/auth-refresh");
  return toSession(response.data);
}
