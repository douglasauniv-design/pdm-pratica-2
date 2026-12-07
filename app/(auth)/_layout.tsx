import { Stack } from "expo-router";
import { authScreenOptions } from "../../src/constants/navigation";

// Fluxo de autenticação: telas públicas, acessíveis só sem login
export default function AuthLayout() {
  return <Stack screenOptions={authScreenOptions} />;
}
