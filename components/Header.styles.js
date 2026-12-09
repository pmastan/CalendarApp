
import { StyleSheet } from "react-native";
import colors from "../constants/colors";

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 25,
    backgroundColor: colors.blue || "blue",
  },

  headerContent: {
    flex: 1,
  },

  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },

  logoContainer: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "#7C3AED",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
    elevation: 4,
    shadowColor: "#7C3AED",
    shadowOpacity: 0.2,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  logoText: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  brand: {
    fontSize: 15,
    fontWeight: "bold",
    letterSpacing: 2,
    color: "white",
  },

  brandSubtitle: {
    fontSize: 8,
    letterSpacing: 2,
    color: "white",
    marginTop: 3,
  },

  title: {
    fontSize: 29,
    fontWeight: "bold",
    color:  "white",
  },

  subtitle: {
    fontSize: 13,
    color: "#666666",
    marginTop: 5,
  },

  date: {
    fontSize: 12,
    color: "white",
    fontWeight: "600",
    
  },

  topRightIcons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginLeft: 8,
  },

  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: colors.lightPurple || "#F3E8FF",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },

  notificationDot: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#EF4444",
    borderWidth: 1,
    borderColor: "#FFFFFF",
  },
  
});

export default styles;
