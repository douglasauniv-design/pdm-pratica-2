import axios from "axios";
import { Platform } from "react-native";

// Endereço do PocketBase rodando no computador:
// - navegador e simulador iOS: localhost
// - emulador Android: 10.0.2.2, que é o localhost do computador visto de dentro do emulador
// - celular físico na mesma rede Wi-Fi: troque pelo IP do computador, ex.: "http://192.168.0.10:8090/"
export const API_URL = Platform.OS === "android" ? "http://10.0.2.2:8090/" : "http://localhost:8090/";

// Instância única do Axios: todas as requisições do app passam por aqui
const api = axios.create({
  baseURL: API_URL,
  timeout: 10000, // depois de 10 segundos sem resposta, a requisição falha com erro de rede
});

// Coloca (ou tira) o token no cabeçalho padrão: as próximas requisições já vão autenticadas
export function setAuthToken(token: string | null) {
  if (token) {
    api.defaults.headers.common.Authorization = token;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
}

export default api;
