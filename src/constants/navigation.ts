import { StyleSheet } from "react-native";
import { Colors } from "./Colors";

const styles = StyleSheet.create({
  header: {
    backgroundColor: Colors.surface,
  },
  headerTitle: {
    fontWeight: "700",
  },
  content: {
    backgroundColor: Colors.background,
  },
});

// Pilha raiz: cada fluxo (grupo de rotas) desenha o próprio cabeçalho
export const rootScreenOptions = {
  headerShown: false,
  contentStyle: styles.content,
};

// Fluxo de autenticação: telas públicas, sem cabeçalho
export const authScreenOptions = {
  headerShown: false,
  contentStyle: styles.content,
};

// Fluxo restrito: cabeçalho com as cores do app
export const appScreenOptions = {
  headerStyle: styles.header,
  headerTintColor: Colors.text,
  headerTitleStyle: styles.headerTitle,
  headerShadowVisible: false,
  contentStyle: styles.content,
};
