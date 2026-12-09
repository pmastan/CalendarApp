
import { StyleSheet } from "react-native";
import colors from "../constants/colors";

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginBottom: 20,
    backgroundColor: "#EAF4FF",
    borderRadius: 22,
    elevation: 5,
    shadowColor: "#7257E8",
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
    overflow: "hidden",
  },

  brandHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 16,
    backgroundColor: colors.white,
  },

  logoContainer: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#4715FC",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 11,
    elevation: 4,
  },

  logoText: {
    fontSize: 27,
    fontWeight: "bold",
    color: colors.white,
  },

  brandContent: {
    flex: 1,
  },

  brandTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#4715FC",
    letterSpacing: 2,
  },

  brandSubtitle: {
    fontSize: 9,
    color: colors.secondaryText,
    letterSpacing: 1.5,
    marginTop: 3,
    fontWeight: "600",
  },

  brandIcon: {
    width: 35,
    height: 35,
    borderRadius: 12,
    backgroundColor: colors.lightPurple,
    justifyContent: "center",
    alignItems: "center",
  },

  brandIconText: {
    fontSize: 22,
    color: "#4715FC",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 16,
    paddingBottom: 14,
    gap: 15,
    backgroundColor: "#4715FC",
  },

  monthButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
  },

  yearButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
  },

  headerText: {
    color: "#4715FC",
    fontSize: 16,
    fontWeight: "bold",
  },

  dropdownIcon: {
    fontSize: 10,
    color: "#4715FC",
    marginLeft: 8,
  },

  calendar: {
    paddingBottom: 10,
    backgroundColor: "#F3E8FF",
  },

  // CUSTOM CALENDAR DATE CELL
  dayCell: {
    width: "70%",
    minHeight: 30,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 5,
    paddingHorizontal: 1,
    borderRadius: 8,
  },

  selectedDayCell: {
    backgroundColor: colors.primary,
  },

  todayCell: {
    borderWidth: 1,
    borderColor: colors.primary,
  },

  dayNumber: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.black,
    marginBottom: 2,
  },

  selectedDayNumber: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  disabledDayNumber: {
    color: "#C5C5C5",
  },

  // FESTIVAL NAME INSIDE DATE CELL
  dayFestivalName: {
    fontSize: 7,
    fontWeight: "bold",
    textAlign: "center",
    lineHeight: 9,
    width: "100%",
  },

  moreFestivalText: {
    fontSize: 7,
    color: "#7C3AED",
    fontWeight: "bold",
  },

  eventIndicator: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#A855F7",
    marginTop: 2,
  },

  // FESTIVAL LEGEND
  legendContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    paddingHorizontal: 12,
    paddingTop: 5,
    paddingBottom: 15,
    gap: 12,
  },

  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },

  legendText: {
    fontSize: 10,
    color: colors.secondaryText,
  },

  // SELECTED DATE DETAILS
  detailsContainer: {
    marginHorizontal: 15,
    marginBottom: 16,
    padding: 15,
    borderRadius: 15,
    backgroundColor: "#F8F6FF",
  },

  detailsTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: colors.black,
    marginBottom: 12,
  },

  festivalCard: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#EAE5F5",
  },

  festivalColor: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 10,
  },

  festivalName: {
    flex: 1,
    fontSize: 14,
    color: colors.black,
    fontWeight: "600",
  },

  festivalCategory: {
    fontSize: 10,
    color: colors.secondaryText,
    marginTop: 3,
  },

  emptyText: {
    fontSize: 13,
    color: colors.secondaryText,
    textAlign: "center",
    paddingVertical: 8,
  },

  // MODALS
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },

  modal: {
    backgroundColor: colors.white,
    width: "100%",
    borderRadius: 20,
    padding: 20,
  },

  yearModal: {
    backgroundColor: colors.white,
    width: "100%",
    height: 420,
    borderRadius: 20,
    padding: 20,
  },

  modalTitle: {
    fontSize: 21,
    fontWeight: "bold",
    color: colors.black,
    marginBottom: 20,
    textAlign: "center",
  },

  monthGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  monthItem: {
    width: "30%",
    paddingVertical: 15,
    marginBottom: 10,
    borderRadius: 10,
    alignItems: "center",
    backgroundColor: colors.gray,
  },

  yearItem: {
    paddingVertical: 15,
    alignItems: "center",
    borderRadius: 10,
    marginBottom: 5,
  },

  activeItem: {
    backgroundColor: colors.primary,
  },

  itemText: {
    fontSize: 15,
    color: colors.text,
    fontWeight: "600",
  },

  activeText: {
    color: colors.white,
  },

  closeButton: {
    marginTop: 15,
    padding: 12,
    alignItems: "center",
  },

  closeText: {
    color: colors.danger,
    fontSize: 15,
    fontWeight: "600",
  },
});

export default styles;
