import { StyleSheet } from "react-native";
import { Colors } from "../../constants/Colors";

const styles = StyleSheet.create({
  button: {
    minHeight: 50,
    backgroundColor: Colors.primary,
    borderRadius: 999,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonPressed: {
    backgroundColor: Colors.primaryPressed,
  },
  buttonDisabled: {
    backgroundColor: Colors.disabled,
  },
  text: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.primaryText,
  },
  textDisabled: {
    color: Colors.disabledText,
  },
});

export default styles;
