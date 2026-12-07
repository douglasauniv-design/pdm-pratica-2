// Os dados do usuário logado que o app usa
export type User = {
  id: string;
  email: string;
  name: string;
};

// Resposta do PocketBase no login e na renovação do token
export type AuthResponse = {
  token: string;
  record: User;
};
