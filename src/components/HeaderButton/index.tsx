import { Ionicons } from "@expo/vector-icons";
import { ComponentProps } from "react";
import { Pressable, Text } from "react-native";
import { Colors } from "../../constants/Colors";
import styles from "./styles";

type HeaderButtonProps = {
  title: string;
  icon: ComponentProps<typeof Ionicons>["name"];
  onPress: () => void;
};

// Botão pequeno para o canto do cabeçalho (ex.: Sair)
export default function HeaderButton({ title, icon, onPress }: HeaderButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={onPress}
      hitSlop={8}
      style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
    >
      <Ionicons name={icon} size={18} color={Colors.text} />
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}
