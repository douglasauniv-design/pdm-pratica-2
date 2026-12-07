import { isAxiosError } from "axios";
import { createContext, PropsWithChildren, useContext, useEffect, useState } from "react";
import AsyncStorageHelper from "../helpers/AsyncStorageHelper";
import { setAuthToken } from "../services/api";
import { loginWithPassword, refreshSession, Session } from "../services/authService";
import { User } from "../types/User";

// Chaves usadas no Async Storage
const TOKEN_KEY = "@cadastro-pets:token";
const USER_KEY = "@cadastro-pets:user";

// Salva a sessão no aparelho e coloca o token no cabeçalho do Axios
async function persistSession(session: Session) {
  setAuthToken(session.token);
  await AsyncStorageHelper.setString(TOKEN_KEY, session.token);
  await AsyncStorageHelper.setObject(USER_KEY, session.user);
}

// Apaga a sessão do aparelho e tira o token do cabeçalho do Axios
async function forgetSession() {
  setAuthToken(null);
  await AsyncStorageHelper.remove(TOKEN_KEY);
  await AsyncStorageHelper.remove(USER_KEY);
}

// 1. Shared Props: o que o contexto oferece a quem consumir
export interface AuthContextProps {
  user: User | null;
  token: string | null;
  isLoading: boolean; // true enquanto a sessão salva é restaurada, ao abrir o app
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

// 2. createContext: começa vazio; quem preenche é o Provider
export const AuthContext = createContext<AuthContextProps | undefined>(undefined);

// 3. Provider: guarda o usuário e o token e entrega tudo à árvore abaixo dele
export default function AuthContextProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  // Começa em true: até ler o Async Storage, o app não sabe se existe sessão
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Ao abrir o app: recupera o token salvo e confere com o servidor se ele ainda vale
  useEffect(() => {
    const restoreSession = async () => {
      try {
        const savedToken = await AsyncStorageHelper.getString(TOKEN_KEY);
        const savedUser = await AsyncStorageHelper.getObject<User>(USER_KEY);

        // Nunca entrou, ou saiu: fica no fluxo de login
        if (!savedToken || !savedUser) {
          return;
        }

        setAuthToken(savedToken);

        try {
          // O servidor confirma o token e devolve outro, com a validade renovada
          const session = await refreshSession();
          await persistSession(session);
          setUser(session.user);
          setToken(session.token);
        } catch (error) {
          if (isAxiosError(error) && error.response?.status === 401) {
            // Token vencido ou inválido: apaga a sessão e o usuário volta para o login
            await forgetSession();
          } else {
            // Servidor fora do ar: mantém a sessão salva, e a lista mostra o erro de conexão
            setUser(savedUser);
            setToken(savedToken);
          }
        }
      } finally {
        setIsLoading(false);
      }
    };

    restoreSession();
  }, []);

  const authContext: AuthContextProps = {
    user,
    token,
    isLoading,
    login: async (email, password) => {
      const session = await loginWithPassword(email.trim(), password);
      await persistSession(session);
      setUser(session.user);
      // Com o token no estado, o Stack.Protected libera a área restrita sozinho
      setToken(session.token);
    },
    logout: async () => {
      await forgetSession();
      setUser(null);
      // Sem token, o Stack.Protected volta para o login sozinho
      setToken(null);
    },
  };

  return <AuthContext.Provider value={authContext}>{children}</AuthContext.Provider>;
}

// 4. Consumer Hook: atalho para ler o contexto, com aviso se faltar o Provider
export function useAuth() {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error("useAuth deve ser usado dentro de um AuthContextProvider!");
  }

  return context;
}
