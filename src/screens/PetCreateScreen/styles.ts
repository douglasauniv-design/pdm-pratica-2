import { StyleSheet } from "react-native";
import { Colors } from "../../constants/Colors";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    width: "100%",
    maxWidth: 640,
    alignSelf: "center",
    padding: 16,
    paddingBottom: 40,
    gap: 16,
  },
  intro: {
    fontSize: 14,
    color: Colors.textMuted,
    lineHeight: 20,
  },
});

export default styles;
