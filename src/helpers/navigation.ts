import { router } from "expo-router";

// Volta para a lista. Se a tela foi aberta direto pelo endereço (no navegador), não há para onde voltar
export function goBackToList() {
  if (router.canGoBack()) {
    router.back();
  } else {
    router.replace("/");
  }
}
