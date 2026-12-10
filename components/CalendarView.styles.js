
import { StyleSheet, Platform } from "react-native";

const PURPLE = "#6D28D9";
const DARK_RED = "#970c10";
const LIGHT_PURPLE = "#F3E8FF";
const TEXT_DARK = "#1E1B2E";
const TEXT_MUTED = "#8B8798";
const WHITE = "#FFFFFF";
const BORDER = "#EEEAF5";
const BACKGROUND = "#F7F6FC";

const CARD_SHADOW = Platform.select({
  ios: {
    shadowColor: "#33205F",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.07,
    shadowRadius: 12,
  },
  android: {
    elevation: 3,
  },
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BACKGROUND,
    paddingHorizontal: 14,
    paddingTop: 12,
  },

  // BRAND HEADER
  brandHeader: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: DARK_RED,
    padding: 15,
    borderRadius: 20,
    marginBottom: 14,
    overflow: "hidden",
    ...CARD_SHADOW,
  },

  logoContainer: {
    width: 54,
    height: 54,
    borderRadius: 15,
    overflow: "hidden",
    backgroundColor: WHITE,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.45)",
  },

  logoImage: {
    width: "100%",
    height: "100%",
  },

  brandContent: {
    flex: 1,
    marginLeft: 13,
  },

  brandTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#d9c199",
    letterSpacing: 2.5,
  },

  brandSubtitle: {
    fontSize: 10,
    fontWeight: "800",
    color: "#d9c199",
    letterSpacing: 2,
    marginTop: 4,
  },

  brandIcon: {
    width: 39,
    height: 39,
    borderRadius: 13,
    backgroundColor: "rgba(255,255,255,0.15)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },

  brandIconText: {
    fontSize: 24,
    color: "#FDE68A",
  },

  // LOCATION
  locationSection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: WHITE,
    padding: 15,
    borderRadius: 17,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: BORDER,
    ...CARD_SHADOW,
  },

  locationTextContainer: {
    flex: 1,
  },

  locationLabel: {
    fontSize: 9,
    fontWeight: "900",
    color: "#d9c199",
    letterSpacing: 1.5,
  },

  locationName: {
    fontSize: 13,
    fontWeight: "800",
    color: "#d9c199",
    marginTop: 6,
  },

  changeLocationButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#970c10",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5D5FF",
  },

  changeLocationText: {
    color: "#d9c199",
    fontSize: 12,
    fontWeight: "800",
  },

  changeLocationArrow: {
    color: "#d9c199",
    marginLeft: 7,
    fontSize: 16,
    fontWeight: "800",
  },

  // MONTH AND YEAR HEADER
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
    backgroundColor: WHITE,
    paddingHorizontal: 15,
    paddingVertical: 13,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: BORDER,
    ...CARD_SHADOW,
  },

  monthButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 5,
    paddingHorizontal: 4,
  },

  yearButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 5,
    paddingHorizontal: 4,
  },

  headerText: {
    fontSize: 17,
    fontWeight: "900",
    color: "#970c10",
  },

  dropdownIcon: {
    fontSize: 10,
    color: "#970c10",
    marginLeft: 9,
  },

  // CALENDAR
  calendar: {
    backgroundColor: WHITE,
    borderRadius: 19,
    paddingTop: 8,
    paddingBottom: 10,
    borderWidth: 1,
    borderColor: BORDER,
    ...CARD_SHADOW,
  },

  dayCell: {
    width: "100%",
    minHeight: 45,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 6,
    paddingHorizontal: 1,
    borderRadius: 11,
  },

  selectedDayCell: {
    backgroundColor: DARK_RED,
    borderRadius: 11,
  },

  todayCell: {
    borderWidth: 1.5,
    borderColor: "#970c10",
    borderRadius: 11,
    
  },
  

  dayNumber: {
    fontSize: 12,
    fontWeight: "800",
    color: "black",
    marginBottom: 4,
  },

  selectedDayNumber: {
    color:"#d9c199" ,
    
  },

  disabledDayNumber: {
    color: "#D3D0DB",
  },

  dayFestivalRow: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    justifyContent: "center",
    marginTop: 2,
  },

  dayFestivalIcon: {
    fontSize: 8,
    marginRight: 1,
  },

  dayFestivalName: {
    fontSize: 8,
    fontWeight: "700",
    maxWidth: "75%",
  },

  moreFestivalText: {
    fontSize: 7,
    fontWeight: "900",
    color: PURPLE,
    marginTop: 1,
  },

  eventIndicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#C084FC",
    marginTop: 3,
  },

  // THIS MONTH'S FESTIVALS
  monthFestivalsContainer: {
    backgroundColor: WHITE,
    marginTop: 17,
    marginHorizontal: 1,
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: BORDER,
    ...CARD_SHADOW,
  },

  monthFestivalsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 17,
  },

  monthFestivalsTitle: {
    fontSize: 17,
    fontWeight: "900",
    color: TEXT_DARK,
    letterSpacing: 0.2,
  },

  monthFestivalsSubtitle: {
    fontSize: 11,
    color: TEXT_MUTED,
    fontWeight: "600",
    marginTop: 5,
  },

  festivalCountBadge: {
    minWidth: 36,
    height: 36,
    paddingHorizontal: 8,
    borderRadius: 12,
    backgroundColor: LIGHT_PURPLE,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E7D5FF",
  },

  festivalCountText: {
    fontSize: 14,
    fontWeight: "900",
    color: PURPLE,
  },

  monthFestivalItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FBFAFE",
    borderRadius: 15,
    padding: 11,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#F0EDF6",
  },

  selectedMonthFestivalItem: {
    backgroundColor: "#F4EDFF",
    borderColor: PURPLE,
    borderWidth: 1.3,
  },

  monthFestivalDate: {
    width: 49,
    height: 55,
    borderRadius: 13,
    justifyContent: "center",
    alignItems: "center",
  },

  monthFestivalDay: {
    color: WHITE,
    fontSize: 20,
    fontWeight: "900",
  },

  monthFestivalWeekday: {
    color: WHITE,
    fontSize: 10,
    fontWeight: "700",
    marginTop: 1,
  },

  monthFestivalIconBox: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: LIGHT_PURPLE,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 11,
  },

  monthFestivalIcon: {
    fontSize: 23,
  },

  monthFestivalInfo: {
    flex: 1,
    justifyContent: "center",
  },

  monthFestivalName: {
    fontSize: 13,
    fontWeight: "800",
    color: TEXT_DARK,
    lineHeight: 19,
  },

  monthFestivalCategory: {
    fontSize: 10,
    color: TEXT_MUTED,
    marginTop: 5,
    fontWeight: "700",
  },

  monthFestivalArrow: {
    fontSize: 26,
    color: "#A78BCE",
    marginLeft: 5,
  },

  noMonthFestivals: {
    alignItems: "center",
    paddingVertical: 28,
    backgroundColor: "#FBFAFE",
    borderRadius: 14,
  },

  noMonthFestivalsIcon: {
    fontSize: 34,
    marginBottom: 10,
  },

  noMonthFestivalsText: {
    fontSize: 12,
    color: TEXT_MUTED,
    textAlign: "center",
    fontWeight: "600",
  },

  // FESTIVAL LEGEND
  legendContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    backgroundColor: "#d9c199",
    padding: 12,
    marginTop: 13,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: BORDER,
  },

  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 7,
    marginVertical: 6,
  },

  legendDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    marginRight: 5,
  },

  legendText: {
    fontSize: 10,
    color: "#625D70",
    fontWeight: "700",
  },

  // SUNRISE AND SUNSET
  sunCard: {
    backgroundColor: WHITE,
    borderRadius: 19,
    padding: 17,
    marginTop: 15,
    borderWidth: 1,
    borderColor: BORDER,
    ...CARD_SHADOW,
  },

  infoSectionTitle: {
    fontSize: 15,
    fontWeight: "900",
    color: DARK_RED,
  },

  loadingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
  },

  loadingText: {
    marginLeft: 10,
    color: TEXT_MUTED,
    fontSize: 12,
    fontWeight: "600",
  },

  errorText: {
    color: "#DC2626",
    fontSize: 12,
    marginTop: 12,
    lineHeight: 19,
  },

  sunTimesRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    marginTop: 19,
  },

  sunTimeItem: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#FFFBEB",
    paddingVertical: 15,
    marginHorizontal: 5,
    borderRadius: 14,
  },

  sunEmoji: {
    fontSize: 28,
    marginBottom: 7,
  },

  sunTimeLabel: {
    color: "#9A7B37",
    fontSize: 11,
    fontWeight: "700",
  },

  sunTimeValue: {
    color: "#473515",
    fontSize: 17,
    fontWeight: "900",
    marginTop: 6,
  },

  sunDivider: {
    height: 55,
    width: 1,
    backgroundColor: BORDER,
  },

  locationFootnote: {
    textAlign: "center",
    color: TEXT_MUTED,
    fontSize: 10,
    marginTop: 13,
    fontWeight: "600",
  },

  // MOON PHASE
  moonCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#d9c199",
    padding: 17,
    borderRadius: 19,
    marginTop: 13,
    borderWidth: 1,
    borderColor: BORDER,
    ...CARD_SHADOW,
  },

  moonIconContainer: {
    width: 59,
    height: 59,
    borderRadius: 17,
    backgroundColor: "#F1EDFF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },

  moonBigIcon: {
    fontSize: 34,
  },

  moonTextContainer: {
    flex: 1,
  },

  moonPhaseName: {
    fontSize: 14,
    fontWeight: "800",
    color: "#970c10",
    marginTop: 6,
  },

  moonIllumination: {
    fontSize: 11,
    color: "#970c10",
    marginTop: 5,
    fontWeight: "600",
  },

  // SELECTED DATE DETAILS
  detailsContainer: {
    backgroundColor: WHITE,
    padding: 16,
    borderRadius: 19,
    marginTop: 15,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: BORDER,
    ...CARD_SHADOW,
  },

  detailsTitle: {
    fontSize: 16,
    fontWeight: "900",
    color: TEXT_DARK,
    marginBottom: 15,
  },

  festivalCard: {
    flexDirection: "row",
    backgroundColor: "#FBFAFE",
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#F0EDF6",
  },

  festivalColor: {
    width: 4,
    borderRadius: 4,
    marginRight: 11,
  },

  festivalIconBox: {
    width: 47,
    height: 47,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  festivalName: {
    fontSize: 14,
    fontWeight: "800",
    color: TEXT_DARK,
  },

  festivalCategory: {
    fontSize: 11,
    color: TEXT_MUTED,
    marginTop: 5,
    fontWeight: "600",
  },

  emptyText: {
    fontSize: 12,
    color: TEXT_MUTED,
    textAlign: "center",
    paddingVertical: 18,
    fontWeight: "600",
  },

  // MODALS
  overlay: {
    flex: 1,
    backgroundColor: "rgba(22, 12, 43, 0.58)",
    justifyContent: "center",
    alignItems: "center",
    padding: 15,
  },

  modal: {
    width: "100%",
    maxWidth: 400,
    backgroundColor: WHITE,
    borderRadius: 23,
    padding: 21,
    borderWidth: 1,
    borderColor: "#EEE7F8",
  },

  cityModal: {
    width: "100%",
    maxWidth: 400,
    maxHeight: "85%",
    backgroundColor: WHITE,
    borderRadius: 23,
    padding: 20,
    borderWidth: 1,
    borderColor: "#EEE7F8",
  },

  yearModal: {
    width: "100%",
    maxWidth: 350,
    height: "75%",
    backgroundColor: WHITE,
    borderRadius: 23,
    padding: 20,
    borderWidth: 1,
    borderColor: "#EEE7F8",
  },

  modalTitle: {
    fontSize: 19,
    fontWeight: "900",
    color: TEXT_DARK,
    textAlign: "center",
    marginBottom: 20,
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
    borderRadius: 13,
    backgroundColor: "#F5F3F9",
    alignItems: "center",
  },

  activeItem: {
    backgroundColor: PURPLE,
  },

  itemText: {
    color: TEXT_DARK,
    fontSize: 14,
    fontWeight: "800",
  },

  activeText: {
    color: WHITE,
  },

  yearItem: {
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 12,
    marginBottom: 5,
  },

  cityStateHeading: {
    fontSize: 11,
    fontWeight: "900",
    color: PURPLE,
    marginTop: 9,
    marginBottom: 9,
    letterSpacing: 1.2,
  },

  cityItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 13,
    paddingHorizontal: 13,
    borderRadius: 12,
    marginBottom: 6,
    backgroundColor: "#F8F7FB",
    borderWidth: 1,
    borderColor: "#F0EDF6",
  },

  activeCityItem: {
    backgroundColor: LIGHT_PURPLE,
    borderWidth: 1.3,
    borderColor: PURPLE,
  },

  cityItemText: {
    fontSize: 13,
    color: TEXT_DARK,
    fontWeight: "700",
  },

  activeCityText: {
    color: PURPLE,
    fontWeight: "900",
  },

  cityCheck: {
    color: PURPLE,
    fontSize: 18,
    fontWeight: "900",
  },

  closeButton: {
    backgroundColor: PURPLE,
    padding: 14,
    borderRadius: 13,
    marginTop: 15,
    alignItems: "center",
  },

  closeText: {
    color: WHITE,
    fontSize: 13,
    fontWeight: "900",
  },
});

export default styles;
