import { Ionicons } from "@expo/vector-icons";
import { ComponentProps } from "react";
import { Text, View } from "react-native";
import { Colors } from "../../constants/Colors";
import FormButton from "../FormButton";
import styles from "./styles";

type EmptyStateProps = {
  icon: ComponentProps<typeof Ionicons>["name"];
  title: string;
  message: string;
  tone?: "default" | "error";
  actionLabel?: string;
  onAction?: () => void;
};

// Mensagem amigável para lista vazia ou erro, com um botão de ação opcional
export default function EmptyState({ icon, title, message, tone = "default", actionLabel, onAction }: EmptyStateProps) {
  const isError = tone === "error";

  return (
    <View style={styles.container}>
      <View style={[styles.iconCircle, isError ? styles.iconCircleError : null]}>
        <Ionicons name={icon} size={36} color={isError ? Colors.danger : Colors.success} />
      </View>

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>

      {actionLabel && onAction ? (
        <View style={styles.action}>
          <FormButton title={actionLabel} onPress={onAction} />
        </View>
      ) : null}
    </View>
  );
}
