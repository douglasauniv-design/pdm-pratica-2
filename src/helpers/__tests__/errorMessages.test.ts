import { AxiosError, AxiosHeaders, AxiosResponse } from "axios";
import { getErrorMessage, getLoginErrorMessage } from "../errorMessages";

// Cria um erro do Axios como o que chega quando o servidor responde com aquele status
function responseError(status: number) {
  const response = {
    status,
    statusText: "",
    data: {},
    headers: {},
    config: { headers: new AxiosHeaders() },
  } as AxiosResponse;

  return new AxiosError("Request failed", "ERR_BAD_REQUEST", undefined, undefined, response);
}

describe("getErrorMessage", () => {
  it("avisa quando o servidor não responde (PocketBase desligado)", () => {
    const networkError = new AxiosError("Network Error", "ERR_NETWORK");

    expect(getErrorMessage(networkError)).toBe(
      "Não foi possível conectar ao servidor. Verifique se o PocketBase está rodando.",
    );
  });

  it("traduz os status mais comuns do PocketBase", () => {
    expect(getErrorMessage(responseError(400))).toBe("O servidor recusou os dados. Confira os campos e tente de novo.");
    expect(getErrorMessage(responseError(401))).toBe("Sua sessão expirou. Saia e entre novamente.");
    expect(getErrorMessage(responseError(404))).toBe("Registro não encontrado. Ele pode ter sido excluído.");
    expect(getErrorMessage(responseError(500))).toBe("O servidor respondeu com um erro (500). Tente novamente.");
  });

  it("tem uma mensagem genérica para erros que não vêm do Axios", () => {
    expect(getErrorMessage(new Error("qualquer coisa"))).toBe("Algo deu errado. Tente novamente.");
  });
});

describe("getLoginErrorMessage", () => {
  it("no login, trata o 400 como e-mail ou senha incorretos", () => {
    expect(getLoginErrorMessage(responseError(400))).toBe("E-mail ou senha incorretos.");
  });

  it("nos outros casos, usa a mesma mensagem do getErrorMessage", () => {
    const networkError = new AxiosError("Network Error", "ERR_NETWORK");

    expect(getLoginErrorMessage(networkError)).toBe(getErrorMessage(networkError));
  });
});
