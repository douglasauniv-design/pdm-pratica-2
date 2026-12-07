import { ActivityIndicator, Pressable, PressableProps, Text } from "react-native";
import { Colors } from "../../constants/Colors";
import styles from "./styles";

// Todas as props do Pressable, mais o texto e o estado de carregamento
type FormButtonProps = PressableProps & {
  title: string;
  loading?: boolean;
};

export default function FormButton({ title, loading = false, disabled, ...rest }: FormButtonProps) {
  // Enquanto a requisição não termina, o botão fica bloqueado para evitar envio duplicado
  const isBlocked = Boolean(disabled) || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: isBlocked, busy: loading }}
      {...rest}
      disabled={isBlocked}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.buttonPressed,
        disabled && !loading && styles.buttonDisabled,
      ]}
    >
      {/* Com a Promise pendente, o texto dá lugar ao indicador de carregamento */}
      {loading ? (
        <ActivityIndicator color={Colors.primaryText} />
      ) : (
        <Text style={[styles.text, disabled && styles.textDisabled]}>{title}</Text>
      )}
    </Pressable>
  );
}
