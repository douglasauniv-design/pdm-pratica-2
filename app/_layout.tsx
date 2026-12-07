import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import LoadingView from "../src/components/LoadingView";
import { rootScreenOptions } from "../src/constants/navigation";
import AuthContextProvider, { useAuth } from "../src/contexts/AuthContext";

// O AuthContextProvider envolve todas as rotas: qualquer tela pode chamar useAuth()
export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthContextProvider>
        <StatusBar style="light" />
        <RootNavigator />
      </AuthContextProvider>
    </SafeAreaProvider>
  );
}

// Escolhe o fluxo pelo token: sem token, só o login existe; com token, só a área restrita
function RootNavigator() {
  const { token, isLoading } = useAuth();

  // Enquanto a sessão salva é conferida, nenhum dos fluxos aparece
  if (isLoading) {
    return <LoadingView message="Restaurando sua sessão..." />;
  }

  return (
    <Stack screenOptions={rootScreenOptions}>
      <Stack.Protected guard={token === null}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>

      <Stack.Protected guard={token !== null}>
        <Stack.Screen name="(app)" />
      </Stack.Protected>
    </Stack>
  );
}
