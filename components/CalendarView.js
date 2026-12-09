
import React, { useEffect, useMemo, useState } from "react";

import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
} from "react-native";

import { Calendar } from "react-native-calendars";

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

// Default icons if a festival does not have an icon.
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

  const [selectedMonth, setSelectedMonth] = useState(
    Number((selectedDate || todayString).split("-")[1]) - 1
  );

  const [selectedYear, setSelectedYear] = useState(
    Number((selectedDate || todayString).split("-")[0])
  );

  // Synchronize selected date with parent component
  useEffect(() => {
    if (selectedDate) {
      setSelectedLocalDate(selectedDate);
      setCurrentMonth(selectedDate);

      const parts = selectedDate.split("-");

      setSelectedYear(Number(parts[0]));
      setSelectedMonth(Number(parts[1]) - 1);
    }
  }, [selectedDate]);

  // Year selection list
  const years = Array.from(
    { length: 101 },
    (_, index) => today.getFullYear() - 50 + index
  );

  // Organize festivals by date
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

  // Get festivals for selected date
  const selectedDateFestivals =
    festivalMap[selectedLocalDate] || [];

  // Get events for selected date
  const selectedDateEvents = Array.isArray(
    safeEvents[selectedLocalDate]
  )
    ? safeEvents[selectedLocalDate]
    : [];

  // Change month and year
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

  // Select a date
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

  // Handle swipe between months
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

  // Custom calendar date cell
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
        {/* Date number */}
        <Text
          style={[
            styles.dayNumber,
            isSelected && styles.selectedDayNumber,
            isDisabled && styles.disabledDayNumber,
          ]}
        >
          {date.day}
        </Text>

        {/* Festival icons and names */}
        {dayFestivals.slice(0, 2).map((festival, index) => (
          <View
            key={`${festival.name}-${index}`}
            style={{
              width: "100%",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              paddingHorizontal: 1,
              marginTop: 1,
            }}
          >
            <Text
              style={{
                fontSize: 9,
                marginRight: 2,
              }}
            >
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
                    ? "#FFFFFF"
                    : CATEGORY_COLORS[festival.category] || "#7C3AED",
                },
              ]}
            >
              {festival.shortName || festival.name}
            </Text>
          </View>
        ))}

        {/* More festivals indicator */}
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

        {/* User event marker */}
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
          <Text style={styles.logoText}>A</Text>
        </View>

        <View style={styles.brandContent}>
          <Text style={styles.brandTitle}>ASPIRE</Text>

          <Text style={styles.brandSubtitle}>
            SMART CALENDAR
          </Text>
        </View>

        <View style={styles.brandIcon}>
          <Text style={styles.brandIconText}>✦</Text>
        </View>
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

      {/* CALENDAR WITH FESTIVAL ICONS */}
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
          todayTextColor: colors.primary,
          arrowColor: colors.primary,
          textSectionTitleColor: colors.secondaryText,
          monthTextColor: colors.black,
          textDayHeaderFontSize: 12,
          textDayHeaderFontWeight: "600",
        }}
        style={styles.calendar}
      />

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

      {/* SELECTED DATE DETAILS */}
      <View style={styles.detailsContainer}>
        <Text style={styles.detailsTitle}>
          {formattedSelectedDate}
        </Text>

        {/* Festival cards with icons */}
        {selectedDateFestivals.map((festival, index) => (
          <View
            key={`${festival.name}-${index}`}
            style={[
              styles.festivalCard,
              {
                alignItems: "center",
              },
            ]}
          >
            {/* Category color */}
            <View
              style={[
                styles.festivalColor,
                {
                  backgroundColor:
                    CATEGORY_COLORS[festival.category] || "#7C3AED",
                },
              ]}
            />

            {/* Festival icon */}
            <View
              style={{
                width: 42,
                height: 42,
                borderRadius: 12,
                backgroundColor:
                  `${CATEGORY_COLORS[festival.category] || "#7C3AED"}15`,
                justifyContent: "center",
                alignItems: "center",
                marginRight: 12,
              }}
            >
              <Text style={{ fontSize: 25 }}>
                {getFestivalIcon(festival)}
              </Text>
            </View>

            {/* Festival information */}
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
              {
                alignItems: "center",
              },
            ]}
          >
            <View
              style={[
                styles.festivalColor,
                { backgroundColor: CATEGORY_COLORS.event },
              ]}
            />

            {/* Event icon */}
            <View
              style={{
                width: 42,
                height: 42,
                borderRadius: 12,
                backgroundColor: "#A8557F15",
                justifyContent: "center",
                alignItems: "center",
                marginRight: 12,
              }}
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
