import { StyleSheet } from "react-native";
import { Colors } from "../../constants/Colors";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    padding: 24,
    backgroundColor: Colors.background,
  },
  message: {
    fontSize: 15,
    color: Colors.textMuted,
    textAlign: "center",
  },
});

export default styles;
