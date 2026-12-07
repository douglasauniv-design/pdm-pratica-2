import { Text, TextInput, TextInputProps, View } from "react-native";
import { Colors } from "../../constants/Colors";
import styles from "./styles";

// Todas as props do TextInput, mais o rótulo e a mensagem de erro
type FormInputProps = TextInputProps & {
  label: string;
  error?: string;
};

export default function FormInput({ label, error, style, ...rest }: FormInputProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      {/* O ...rest repassa value, onChangeText, onBlur, placeholder etc. ao TextInput */}
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={Colors.placeholder}
        {...rest}
        style={[styles.input, error ? styles.inputError : null, style]}
      />

      {/* Validação visual: a mensagem só existe quando há erro */}
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}
