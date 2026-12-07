import { StyleSheet } from "react-native";
import { Colors } from "../../constants/Colors";

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  buttonPressed: {
    backgroundColor: Colors.input,
  },
  text: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.text,
  },
});

export default styles;
