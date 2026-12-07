import { isAxiosError } from "axios";

// Converte um erro de requisição numa mensagem que o usuário entende
export function getErrorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    // Sem resposta: o servidor não foi alcançado (desligado, endereço errado ou sem rede)
    if (!error.response) {
      return "Não foi possível conectar ao servidor. Verifique se o PocketBase está rodando.";
    }

    switch (error.response.status) {
      case 400:
        return "O servidor recusou os dados. Confira os campos e tente de novo.";
      case 401:
      case 403:
        return "Sua sessão expirou. Saia e entre novamente.";
      case 404:
        return "Registro não encontrado. Ele pode ter sido excluído.";
      default:
        return `O servidor respondeu com um erro (${error.response.status}). Tente novamente.`;
    }
  }

  return "Algo deu errado. Tente novamente.";
}

// No login, um 400 do PocketBase significa e-mail ou senha errados
export function getLoginErrorMessage(error: unknown): string {
  if (isAxiosError(error) && error.response?.status === 400) {
    return "E-mail ou senha incorretos.";
  }

  return getErrorMessage(error);
}
