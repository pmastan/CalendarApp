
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
    backgroundColor: "#d9c199",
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
    backgroundColor: "#970c10",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
    elevation: 4,
    shadowColor: "#970c10",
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
  color: "#970c10",
  marginLeft: 10, // Space between logo and text
},

  brandSubtitle: {
    fontSize: 8,
    letterSpacing: 2,
    color: "#970c10",
    marginTop: 3,
      marginLeft: 10, // Space between logo and text

  },

  title: {
    fontSize: 29,
    fontWeight: "bold",
    color:  "#970c10",
  },

  subtitle: {
    fontSize: 13,
    color: "#666666",
    marginTop: 5,
  },

  date: {
    fontSize: 12,
    color: "#970c10",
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
    backgroundColor: "white",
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
    borderColor: "#970c10",
  },
  
logoContainer: {
  width: 35,
  height: 35,
  borderRadius: 15,
  overflow: "hidden",
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: "white",
},

logoImage: {
  width: "100%",
  height: "100%",
},

  
});

export default styles;
