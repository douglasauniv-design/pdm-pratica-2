import { Stack } from "expo-router";
import { appScreenOptions } from "../../src/constants/navigation";

// Fluxo restrito: só entra na navegação quando há token (ver app/_layout.tsx)
export default function AppLayout() {
  return <Stack screenOptions={appScreenOptions} />;
}
