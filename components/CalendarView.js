
import React, { useEffect, useMemo, useState, useCallback } from "react";

import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  Image,
  ActivityIndicator,
} from "react-native";

import { Calendar } from "react-native-calendars";
import * as Location from "expo-location";

import colors from "../constants/colors";
import festivals from "../constants/festivals";
import styles from "./CalendarView.styles";

const MONTHS = [
  "January", "February", "March",
  "April", "May", "June",
  "July", "August", "September",
  "October", "November", "December",
];

const CATEGORY_COLORS = {
  hindu: "#7C3AED",
  national: "#EF4444",
  islamic: "#16A34A",
  christian: "#2563EB",
  sikh: "#F59E0B",
  event: "#A855F7",
};

const CATEGORY_LABELS = {
  hindu: "Hindu",
  national: "National",
  islamic: "Islamic",
  christian: "Christian",
  sikh: "Sikh",
  event: "Your Event",
};

const CATEGORY_ICONS = {
  hindu: "🪔",
  national: "🇮🇳",
  islamic: "🌙",
  christian: "✝️",
  sikh: "🪯",
  event: "📌",
};

const getFestivalIcon = (festival) => {
  return festival.icon || CATEGORY_ICONS[festival.category] || "🎉";
};

const formatDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const formatSunTime = (isoTime) => {
  if (!isoTime) return "--";

  return new Date(isoTime).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

// Approximate astronomical moon phase.
// This is not a traditional Hindu Panchang tithi calculation.
const getMoonPhase = (dateString) => {
  const [year, month, day] = dateString.split("-").map(Number);

  const date = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));

  const julianDate = date.getTime() / 86400000 + 2440587.5;

  const knownNewMoon = 2451550.1;
  const synodicMonth = 29.530588853;

  let age = (julianDate - knownNewMoon) % synodicMonth;

  if (age < 0) {
    age += synodicMonth;
  }

  const phase = age / synodicMonth;

  const illumination =
    ((1 - Math.cos(2 * Math.PI * phase)) / 2) * 100;

  let name = "Waxing Crescent";
  let icon = "🌒";

  if (age < 0.8 || age > synodicMonth - 0.8) {
    name = "New Moon (Amavasya)";
    icon = "🌑";
  } else if (Math.abs(age - synodicMonth / 2) < 0.8) {
    name = "Full Moon (Purnima)";
    icon = "🌕";
  } else if (age < synodicMonth * 0.25) {
    name = "Waxing Crescent";
    icon = "🌒";
  } else if (age < synodicMonth * 0.5) {
    name = "First Quarter";
    icon = "🌓";
  } else if (age < synodicMonth * 0.75) {
    name = "Waning Gibbous";
    icon = "🌖";
  } else {
    name = "Last Quarter";
    icon = "🌗";
  }

  return {
    name,
    icon,
    illumination: Math.round(illumination),
  };
};

export default function CalendarView({
  selectedDate,
  onDateChange,
  events = {},
}) {
  const today = new Date();
  const todayString = formatDate(today);

  const safeEvents =
    events && typeof events === "object" ? events : {};

  const [currentMonth, setCurrentMonth] = useState(
    selectedDate || todayString
  );

  const [selectedLocalDate, setSelectedLocalDate] = useState(
    selectedDate || todayString
  );

  const [monthModal, setMonthModal] = useState(false);
  const [yearModal, setYearModal] = useState(false);

  // Device location state
  const [locationData, setLocationData] = useState(null);
  const [locationName, setLocationName] = useState("");
  const [locationLoading, setLocationLoading] = useState(true);
  const [locationError, setLocationError] = useState("");

  // Sunrise and sunset state
  const [sunTimes, setSunTimes] = useState(null);
  const [sunLoading, setSunLoading] = useState(false);
  const [sunError, setSunError] = useState("");

  const [selectedMonth, setSelectedMonth] = useState(
    Number((selectedDate || todayString).split("-")[1]) - 1
  );

  const [selectedYear, setSelectedYear] = useState(
    Number((selectedDate || todayString).split("-")[0])
  );

  // Synchronize selected date with parent component.
  useEffect(() => {
    if (selectedDate) {
      setSelectedLocalDate(selectedDate);
      setCurrentMonth(selectedDate);

      const parts = selectedDate.split("-");

      setSelectedYear(Number(parts[0]));
      setSelectedMonth(Number(parts[1]) - 1);
    }
  }, [selectedDate]);

  // Get device location and detect city automatically.
  const getCurrentLocation = useCallback(async () => {
    setLocationLoading(true);
    setLocationError("");
    setLocationData(null);
    setLocationName("");
    setSunTimes(null);
    setSunError("");

    try {
      const servicesEnabled =
        await Location.hasServicesEnabledAsync();

      if (!servicesEnabled) {
        throw new Error(
          "Your device location service is turned off. Please enable GPS and try again."
        );
      }

      const permission =
        await Location.requestForegroundPermissionsAsync();

      if (permission.status !== "granted") {
        throw new Error(
          "Location permission was denied. Please allow location access in your phone settings."
        );
      }

      const position =
        await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });

      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;

      let detectedCity = "Current Location";
      let detectedState = "";

      try {
        const addresses = await Location.reverseGeocodeAsync({
          latitude,
          longitude,
        });

        if (addresses && addresses.length > 0) {
          const address = addresses[0];

          detectedCity =
            address.city ||
            address.district ||
            address.subregion ||
            address.name ||
            "Current Location";

          detectedState =
            address.region || address.country || "";
        }
      } catch (geocodeError) {
        console.log("Reverse geocoding error:", geocodeError);
      }

      setLocationData({
        latitude,
        longitude,
      });

      setLocationName(
        detectedState
          ? `${detectedCity}, ${detectedState}`
          : detectedCity
      );
    } catch (error) {
      console.log("Location error:", error);

      setLocationError(
        error.message ||
        "Unable to detect your current location. Please try again."
      );
    } finally {
      setLocationLoading(false);
    }
  }, []);

  // Ask for location permission when the screen first opens.
  useEffect(() => {
    getCurrentLocation();
  }, [getCurrentLocation]);

  // Fetch sunrise and sunset using actual device coordinates.
  useEffect(() => {
    let isActive = true;

    const fetchSunTimes = async () => {
      if (!locationData) {
        setSunTimes(null);
        setSunLoading(false);
        return;
      }

      setSunLoading(true);
      setSunError("");
      setSunTimes(null);

      try {
        const url =
          `https://api.sunrise-sunset.org/json` +
          `?lat=${locationData.latitude}` +
          `&lng=${locationData.longitude}` +
          `&date=${selectedLocalDate}` +
          `&formatted=0`;

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(
            "Unable to get sunrise and sunset timings."
          );
        }

        const data = await response.json();

        if (data.status !== "OK") {
          throw new Error(
            "Sun timing information is unavailable."
          );
        }

        if (isActive) {
          setSunTimes({
            sunrise: formatSunTime(data.results.sunrise),
            sunset: formatSunTime(data.results.sunset),
          });
        }
      } catch (error) {
        if (isActive) {
          setSunError(
            "Could not load sun timings. Please check your internet connection."
          );
        }
      } finally {
        if (isActive) {
          setSunLoading(false);
        }
      }
    };

    fetchSunTimes();

    return () => {
      isActive = false;
    };
  }, [selectedLocalDate, locationData]);

  // Year selection list.
  const years = Array.from(
    { length: 101 },
    (_, index) => today.getFullYear() - 50 + index
  );

  // Organize festivals by date.
  const festivalMap = useMemo(() => {
    const map = {};

    festivals.forEach((festival) => {
      if (!map[festival.date]) {
        map[festival.date] = [];
      }

      map[festival.date].push(festival);
    });

    return map;
  }, []);

  const selectedDateFestivals =
    festivalMap[selectedLocalDate] || [];

  const selectedDateEvents = Array.isArray(
    safeEvents[selectedLocalDate]
  )
    ? safeEvents[selectedLocalDate]
    : [];

  // Get festivals for the currently displayed month and year.
  const thisMonthFestivals = useMemo(() => {
    const [year, month] = currentMonth.split("-").map(Number);

    return festivals
      .filter((festival) => {
        const [festivalYear, festivalMonth] = festival.date
          .split("-")
          .map(Number);

        return (
          festivalYear === year &&
          festivalMonth === month
        );
      })
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [currentMonth]);

  const moonPhase = useMemo(
    () => getMoonPhase(selectedLocalDate),
    [selectedLocalDate]
  );

  // Change month and year.
  const changeMonthYear = (month, year) => {
    setSelectedMonth(month);
    setSelectedYear(year);

    const newDate =
      `${year}-${String(month + 1).padStart(2, "0")}-01`;

    setCurrentMonth(newDate);
    setSelectedLocalDate(newDate);

    if (onDateChange) {
      onDateChange(newDate);
    }
  };

  // Select a date.
  const handleDayPress = (day) => {
    if (!day?.dateString) return;

    setCurrentMonth(day.dateString);
    setSelectedLocalDate(day.dateString);

    const parts = day.dateString.split("-");

    setSelectedYear(Number(parts[0]));
    setSelectedMonth(Number(parts[1]) - 1);

    if (onDateChange) {
      onDateChange(day.dateString);
    }
  };

  // Select a festival and navigate to its date.
  const handleFestivalPress = (festival) => {
    handleDayPress({
      dateString: festival.date,
    });
  };

  // Handle swipe between months.
  const handleMonthChange = (month) => {
    setCurrentMonth(month.dateString);
    setSelectedMonth(month.month - 1);
    setSelectedYear(month.year);
  };

  const formattedSelectedDate = new Date(
    `${selectedLocalDate}T00:00:00`
  ).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  // Custom calendar date cell.
  const renderCalendarDay = ({ date, state }) => {
    if (!date) {
      return <View style={styles.dayCell} />;
    }

    const dateString = date.dateString;

    const dayFestivals = festivalMap[dateString] || [];

    const dayEvents = Array.isArray(safeEvents[dateString])
      ? safeEvents[dateString]
      : [];

    const isSelected = dateString === selectedLocalDate;
    const isToday = dateString === todayString;
    const isDisabled = state === "disabled";

    return (
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => handleDayPress(date)}
        style={[
          styles.dayCell,
          isSelected && styles.selectedDayCell,
          isToday && !isSelected && styles.todayCell,
        ]}
      >
        <Text
          style={[
            styles.dayNumber,
            isSelected && styles.selectedDayNumber,
            isDisabled && styles.disabledDayNumber,
          ]}
        >
          {date.day}
        </Text>

        {dayFestivals.slice(0, 2).map((festival, index) => (
          <View
            key={`${festival.name}-${index}`}
            style={styles.dayFestivalRow}
          >
            <Text style={styles.dayFestivalIcon}>
              {getFestivalIcon(festival)}
            </Text>

            <Text
              numberOfLines={1}
              style={[
                styles.dayFestivalName,
                {
                  flexShrink: 1,
                  fontSize: 8,
                  color: isSelected
                    ? "#d9c199"
                    : "black",
                },
              ]}
            >
              {festival.shortName || festival.name}
            </Text>
          </View>
        ))}

        {dayFestivals.length > 2 && (
          <Text
            style={[
              styles.moreFestivalText,
              isSelected && { color: "#FFFFFF" },
            ]}
          >
            +{dayFestivals.length - 2} more
          </Text>
        )}

        {dayEvents.length > 0 && (
          <View
            style={[
              styles.eventIndicator,
              isSelected && { backgroundColor: "#FFFFFF" },
            ]}
          />
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>

      {/* ASPIRE BRAND HEADER */}
      <View style={styles.brandHeader}>
        <View style={styles.logoContainer}>
          <Image
            source={require("../assets/LOGO.png")}
            style={styles.logoImage}
            resizeMode="contain"
          />
        </View>

        <View style={styles.brandContent}>
          <Text style={styles.brandTitle}>ASPIRE</Text>
          <Text style={styles.brandSubtitle}>SMART CALENDAR</Text>
        </View>

        <View style={styles.brandIcon}>
          <Text style={styles.brandIconText}>✦</Text>
        </View>
      </View>

      {/* AUTOMATIC DEVICE LOCATION */}
      <View style={styles.locationSection}>
        <View style={styles.locationTextContainer}>
          <Text style={styles.locationLabel}>
            YOUR CURRENT LOCATION
          </Text>

          {locationLoading ? (
            <View style={{ flexDirection: "row", alignItems: "center", marginTop: 6 }}>
              <ActivityIndicator
                size="small"
                color={colors.primary}
              />
              <Text style={{ marginLeft: 8, color: "#666" }}>
                Detecting your location...
              </Text>
            </View>
          ) : locationError ? (
            <Text
              style={{
                color: "#DC2626",
                fontSize: 12,
                marginTop: 5,
                maxWidth: 230,
              }}
            >
              {locationError}
            </Text>
          ) : (
            <Text style={styles.locationName}>
              📍 {locationName}
            </Text>
          )}
        </View>

        <TouchableOpacity
          style={styles.changeLocationButton}
          onPress={getCurrentLocation}
          activeOpacity={0.7}
          disabled={locationLoading}
        >
          <Text style={styles.changeLocationText}>
            {locationLoading ? "Loading..." : "Refresh"}
          </Text>
          <Text style={styles.changeLocationArrow}>↻</Text>
        </TouchableOpacity>
      </View>

      {/* MONTH AND YEAR HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.monthButton}
          activeOpacity={0.7}
          onPress={() => setMonthModal(true)}
        >
          <Text style={styles.headerText}>
            {MONTHS[selectedMonth]}
          </Text>
          <Text style={styles.dropdownIcon}>▼</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.yearButton}
          activeOpacity={0.7}
          onPress={() => setYearModal(true)}
        >
          <Text style={styles.headerText}>
            {selectedYear}
          </Text>
          <Text style={styles.dropdownIcon}>▼</Text>
        </TouchableOpacity>
      </View>

      {/* CALENDAR */}
      <Calendar
        key={currentMonth.substring(0, 7)}
        current={currentMonth}
        onMonthChange={handleMonthChange}
        dayComponent={renderCalendarDay}
        enableSwipeMonths={true}
        hideExtraDays={true}
        renderHeader={() => null}
        theme={{
          backgroundColor: colors.white,
          calendarBackground: colors.white,

          // Today date
          todayTextColor: "#FFFFFF",
          todayBackgroundColor: "#7C3AED",

          // Previous and next arrows
          arrowColor: "#d9c199",
          arrowStyle: {
            marginHorizontal: 10,
          },

          // Days: Sun, Mon, Tue...
          textSectionTitleColor: "#970c10",
          textDayHeaderFontSize: 13,
          textDayHeaderFontWeight: "bold",

          // Date numbers
          dayTextColor: "#252033",
          textDayFontSize: 14,
          textDayFontWeight: "500",

          // Disabled dates
          textDisabledColor: "#D1D5DB",

          // Selected date
          selectedDayBackgroundColor: "#7C3AED",
          selectedDayTextColor: "#d9c199",

          // Month and year
          monthTextColor: "#6D28D9",
          textMonthFontSize: 17,
          textMonthFontWeight: "bold",
        }}
        style={styles.calendar}
      />

      {/* THIS MONTH'S FESTIVALS */}
      <View style={styles.monthFestivalsContainer}>
        <View style={styles.monthFestivalsHeader}>
          <View>
            <Text style={styles.monthFestivalsTitle}>
              🎉 This Month's Festivals
            </Text>

            <Text style={styles.monthFestivalsSubtitle}>
              {MONTHS[selectedMonth]} {selectedYear}
            </Text>
          </View>

          <View style={styles.festivalCountBadge}>
            <Text style={styles.festivalCountText}>
              {thisMonthFestivals.length}
            </Text>
          </View>
        </View>

        {thisMonthFestivals.length > 0 ? (
          thisMonthFestivals.map((festival, index) => {
            const festivalDate = new Date(
              `${festival.date}T00:00:00`
            );

            const day = festivalDate.getDate();

            const weekday = festivalDate.toLocaleDateString(
              "en-IN",
              { weekday: "short" }
            );

            const isSelected =
              festival.date === selectedLocalDate;

            return (
              <TouchableOpacity
                key={`${festival.date}-${festival.name}-${index}`}
                activeOpacity={0.75}
                onPress={() => handleFestivalPress(festival)}
                style={[
                  styles.monthFestivalItem,
                  isSelected && styles.selectedMonthFestivalItem,
                ]}
              >
                <View
                  style={[
                    styles.monthFestivalDate,
                    {
                      backgroundColor:
                        CATEGORY_COLORS[festival.category] || "#7C3AED",
                    },
                  ]}
                >
                  <Text style={styles.monthFestivalDay}>
                    {day}
                  </Text>

                  <Text style={styles.monthFestivalWeekday}>
                    {weekday}
                  </Text>
                </View>

                <View style={styles.monthFestivalIconBox}>
                  <Text style={styles.monthFestivalIcon}>
                    {getFestivalIcon(festival)}
                  </Text>
                </View>

                <View style={styles.monthFestivalInfo}>
                  <Text
                    style={styles.monthFestivalName}
                    numberOfLines={2}
                  >
                    {festival.name}
                  </Text>

                  <Text style={styles.monthFestivalCategory}>
                    {CATEGORY_LABELS[festival.category] || "Festival"}
                  </Text>
                </View>

                <Text style={styles.monthFestivalArrow}>
                  ›
                </Text>
              </TouchableOpacity>
            );
          })
        ) : (
          <View style={styles.noMonthFestivals}>
            <Text style={styles.noMonthFestivalsIcon}>📅</Text>

            <Text style={styles.noMonthFestivalsText}>
              No festivals added for this month.
            </Text>
          </View>
        )}
      </View>

      {/* FESTIVAL CATEGORY LEGEND */}
      <View style={styles.legendContainer}>
        {Object.keys(CATEGORY_LABELS).map((category) => (
          <View key={category} style={styles.legendItem}>
            <View
              style={[
                styles.legendDot,
                {
                  backgroundColor: CATEGORY_COLORS[category],
                },
              ]}
            />

            <Text style={styles.legendText}>
              {CATEGORY_LABELS[category]}
            </Text>
          </View>
        ))}
      </View>

      {/* SUNRISE AND SUNSET */}
      <View style={styles.sunCard}>
        <Text style={styles.infoSectionTitle}>
          ☀️ Sun Timings
        </Text>

        {!locationData ? (
          <View style={{ alignItems: "center", paddingVertical: 15 }}>
            <Text style={styles.errorText}>
              Enable location to view sunrise and sunset.
            </Text>

            {!locationLoading && (
              <TouchableOpacity
                onPress={getCurrentLocation}
                style={{
                  marginTop: 12,
                  backgroundColor: colors.primary,
                  paddingHorizontal: 18,
                  paddingVertical: 10,
                  borderRadius: 20,
                }}
              >
                <Text style={{ color: "#FFFFFF", fontWeight: "600" }}>
                  Enable Location
                </Text>
              </TouchableOpacity>
            )}
          </View>
        ) : sunLoading ? (
          <View style={styles.loadingRow}>
            <ActivityIndicator color={colors.primary} />
            <Text style={styles.loadingText}>
              Loading sun timings...
            </Text>
          </View>
        ) : sunError ? (
          <Text style={styles.errorText}>{sunError}</Text>
        ) : (
          <View style={styles.sunTimesRow}>
            <View style={styles.sunTimeItem}>
              <Text style={styles.sunEmoji}>🌅</Text>
              <Text style={styles.sunTimeLabel}>Sunrise</Text>
              <Text style={styles.sunTimeValue}>
                {sunTimes?.sunrise || "--"}
              </Text>
            </View>

            <View style={styles.sunDivider} />

            <View style={styles.sunTimeItem}>
              <Text style={styles.sunEmoji}>🌇</Text>
              <Text style={styles.sunTimeLabel}>Sunset</Text>
              <Text style={styles.sunTimeValue}>
                {sunTimes?.sunset || "--"}
              </Text>
            </View>
          </View>
        )}

        <Text style={styles.locationFootnote}>
          {locationData
            ? `Timings for ${locationName}`
            : "Waiting for device location"}
        </Text>
      </View>

      {/* MOON PHASE */}
      <View style={styles.moonCard}>
        <View style={styles.moonIconContainer}>
          <Text style={styles.moonBigIcon}>
            {moonPhase.icon}
          </Text>
        </View>

        <View style={styles.moonTextContainer}>
          <Text style={styles.infoSectionTitle}>
            Moon Phase
          </Text>

          <Text style={styles.moonPhaseName}>
            {moonPhase.name}
          </Text>

          <Text style={styles.moonIllumination}>
            Approx. {moonPhase.illumination}% illuminated
          </Text>
        </View>
      </View>

      {/* SELECTED DATE DETAILS */}
      <View style={styles.detailsContainer}>
        <Text style={styles.detailsTitle}>
          {formattedSelectedDate}
        </Text>

        {/* FESTIVAL CARDS */}
        {selectedDateFestivals.map((festival, index) => (
          <View
            key={`${festival.name}-${index}`}
            style={[
              styles.festivalCard,
              { alignItems: "center" },
            ]}
          >
            <View
              style={[
                styles.festivalColor,
                {
                  backgroundColor:
                    CATEGORY_COLORS[festival.category] || "#7C3AED",
                },
              ]}
            />

            <View
              style={[
                styles.festivalIconBox,
                {
                  backgroundColor:
                    `${CATEGORY_COLORS[festival.category] || "#7C3AED"}15`,
                },
              ]}
            >
              <Text style={{ fontSize: 25 }}>
                {getFestivalIcon(festival)}
              </Text>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.festivalName}>
                {festival.name}
              </Text>

              <Text style={styles.festivalCategory}>
                {CATEGORY_LABELS[festival.category] || "Festival"}
              </Text>
            </View>
          </View>
        ))}

        {/* USER EVENTS */}
        {selectedDateEvents.map((event, index) => (
          <View
            key={event.id || `${event.title}-${index}`}
            style={[
              styles.festivalCard,
              { alignItems: "center" },
            ]}
          >
            <View
              style={[
                styles.festivalColor,
                { backgroundColor: CATEGORY_COLORS.event },
              ]}
            />

            <View
              style={[
                styles.festivalIconBox,
                { backgroundColor: "#A8557F15" },
              ]}
            >
              <Text style={{ fontSize: 25 }}>📌</Text>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.festivalName}>
                {event.title || "Untitled Event"}
              </Text>

              <Text style={styles.festivalCategory}>
                Your Event
                {event.time ? ` • ${event.time}` : ""}
              </Text>
            </View>
          </View>
        ))}

        {/* EMPTY STATE */}
        {selectedDateFestivals.length === 0 &&
          selectedDateEvents.length === 0 && (
            <Text style={styles.emptyText}>
              No festivals or events on this date.
            </Text>
          )}
      </View>

      {/* MONTH SELECTION MODAL */}
      <Modal
        visible={monthModal}
        transparent
        animationType="fade"
        onRequestClose={() => setMonthModal(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>
              Select Month
            </Text>

            <View style={styles.monthGrid}>
              {MONTHS.map((month, index) => (
                <TouchableOpacity
                  key={month}
                  style={[
                    styles.monthItem,
                    selectedMonth === index && styles.activeItem,
                  ]}
                  onPress={() => {
                    changeMonthYear(index, selectedYear);
                    setMonthModal(false);
                  }}
                >
                  <Text
                    style={[
                      styles.itemText,
                      selectedMonth === index && styles.activeText,
                    ]}
                  >
                    {month.substring(0, 3)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              onPress={() => setMonthModal(false)}
              style={styles.closeButton}
            >
              <Text style={styles.closeText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* YEAR SELECTION MODAL */}
      <Modal
        visible={yearModal}
        transparent
        animationType="fade"
        onRequestClose={() => setYearModal(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.yearModal}>
            <Text style={styles.modalTitle}>
              Select Year
            </Text>

            <FlatList
              data={years}
              keyExtractor={(item) => item.toString()}
              initialScrollIndex={Math.max(
                0,
                years.indexOf(selectedYear)
              )}
              getItemLayout={(data, index) => ({
                length: 50,
                offset: 50 * index,
                index,
              })}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.yearItem,
                    selectedYear === item && styles.activeItem,
                  ]}
                  onPress={() => {
                    changeMonthYear(selectedMonth, item);
                    setYearModal(false);
                  }}
                >
                  <Text
                    style={[
                      styles.itemText,
                      selectedYear === item && styles.activeText,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              )}
            />

            <TouchableOpacity
              onPress={() => setYearModal(false)}
              style={styles.closeButton}
            >
              <Text style={styles.closeText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </View>
  );
}
