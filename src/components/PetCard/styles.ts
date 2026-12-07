import { StyleSheet } from "react-native";
import { Colors } from "../../constants/Colors";

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 16,
    marginBottom: 12,
    overflow: "hidden",
  },
  main: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 16,
  },
  mainPressed: {
    backgroundColor: Colors.input,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.primarySoft,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.success,
  },
  info: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontSize: 17,
    fontWeight: "bold",
    color: Colors.text,
  },
  details: {
    fontSize: 14,
    color: Colors.textMuted,
  },
  badge: {
    alignSelf: "flex-start",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginTop: 2,
  },
  badgeOk: {
    backgroundColor: Colors.primarySoft,
  },
  badgePending: {
    backgroundColor: Colors.warningSoft,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
  },
  badgeTextOk: {
    color: Colors.success,
  },
  badgeTextPending: {
    color: Colors.warning,
  },
  side: {
    width: 56,
    alignItems: "center",
    justifyContent: "center",
  },
  deleteButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  deleteButtonPressed: {
    backgroundColor: Colors.dangerSoft,
  },
});

export default styles;
