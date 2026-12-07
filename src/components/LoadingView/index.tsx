import { ActivityIndicator, Text, View } from "react-native";
import { Colors } from "../../constants/Colors";
import styles from "./styles";

type LoadingViewProps = {
  message: string;
};

// Tela de espera: aparece enquanto uma requisição de leitura não termina
export default function LoadingView({ message }: LoadingViewProps) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={Colors.primary} />
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}
