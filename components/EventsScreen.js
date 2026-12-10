
import React, { useMemo, useState, useEffect, useRef } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image,
  Animated,
  Platform,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

const FILTERS = ["All", "Upcoming", "Past"];

const getToday = () => {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const formatDate = (dateString) => {
  if (!dateString) return "Date not available";

  const [year, month, day] = dateString.split("-").map(Number);

  if (!year || !month || !day) return dateString;

  return new Date(year, month - 1, day).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export default function EventsScreen({
  events = [],
  onCreate,
  onUpdate,
  onDelete,
  onBack,
}) {
  const [searchText, setSearchText] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  // Screen entrance animation.
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(25)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        speed: 12,
        bounciness: 5,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  const today = getToday();

  // Search and filter events.
  const filteredEvents = useMemo(() => {
    const search = searchText.trim().toLowerCase();

    return [...events]
      .filter((event) => {
        const searchableText = [
          event.title,
          event.description,
          event.category,
          event.date,
          event.time,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return searchableText.includes(search);
      })
      .filter((event) => {
        if (activeFilter === "Upcoming") {
          return event.date >= today;
        }

        if (activeFilter === "Past") {
          return event.date < today;
        }

        return true;
      })
      .sort((a, b) => {
        const first = `${a.date || ""} ${a.time || ""}`;
        const second = `${b.date || ""} ${b.time || ""}`;

        return first.localeCompare(second);
      });
  }, [events, searchText, activeFilter, today]);

  // Edit event.
  const handleUpdate = (item) => {
    if (typeof onUpdate === "function") {
      onUpdate(item);
    } else {
      console.warn("onUpdate function was not passed to EventsScreen");
    }
  };

  // Delete event.
  // IMPORTANT: Confirmation is handled only in App.js.
  const handleDelete = (item) => {
    console.log("Delete button pressed:", item);

    if (typeof onDelete !== "function") {
      console.warn("onDelete function was not passed to EventsScreen");
      return;
    }

    onDelete(item);
  };

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.brandContainer}>
            <View style={styles.logoContainer}>
              <Image
                source={require("../assets/LOGO.png")}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>

            <View>
              <Text style={styles.brandName}>ASPIRE</Text>
              <Text style={styles.brandSubtitle}>SMART PLANNING</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.backButton}
            onPress={onBack}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={22} color="white" />
          </TouchableOpacity>
        </View>

        <View style={styles.titleRow}>
          <View>
            <Text style={styles.headerTitle}>My Events</Text>
            <Text style={styles.headerSubtitle}>
              Manage your plans and activities
            </Text>
          </View>

          <TouchableOpacity
            style={styles.addButton}
            onPress={onCreate}
            activeOpacity={0.8}
          >
            <Ionicons name="add" size={25} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.countBadge}>
          <Ionicons name="calendar-outline" size={15} color="#970c10" />
          <Text style={styles.countText}>
            {filteredEvents.length} events found
          </Text>
        </View>
      </View>

      {/* MAIN CONTENT */}
      <ScrollView
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* SEARCH */}
        <View style={styles.searchContainer}>
          <Ionicons
            name="search-outline"
            size={21}
            color="#d9c199"
          />

          <TextInput
            style={styles.searchInput}
            placeholder="Search your events..."
            placeholderTextColor="#A49AAF"
            value={searchText}
            onChangeText={setSearchText}
            returnKeyType="search"
          />

          {searchText.length > 0 && (
            <TouchableOpacity onPress={() => setSearchText("")}>
              <Ionicons
                name="close-circle"
                size={21}
                color="#8B5CF6"
              />
            </TouchableOpacity>
          )}
        </View>

        {/* FILTER HEADER */}
        <View style={styles.filterHeader}>
          <Text style={styles.sectionTitle}>Your Activities</Text>
          <Text style={styles.filterHint}>Filter events</Text>
        </View>

        {/* FILTER BUTTONS */}
        <View style={styles.filterContainer}>
          {FILTERS.map((filter) => {
            const selected = activeFilter === filter;

            return (
              <TouchableOpacity
                key={filter}
                style={[
                  styles.filterButton,
                  selected && styles.activeFilterButton,
                ]}
                onPress={() => setActiveFilter(filter)}
                activeOpacity={0.75}
              >
                <Text
                  style={[
                    styles.filterText,
                    selected && styles.activeFilterText,
                  ]}
                >
                  {filter}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* EVENTS */}
        {filteredEvents.length === 0 ? (
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIconContainer}>
              <Ionicons
                name="calendar-outline"
                size={45}
                color="#d9c199"
              />
            </View>

            <Text style={styles.emptyTitle}>No Events Found</Text>

            <Text style={styles.emptySubtitle}>
              You don't have any events here yet.
              Create an event and organize your schedule.
            </Text>

            <TouchableOpacity
              style={styles.emptyButton}
              onPress={onCreate}
              activeOpacity={0.8}
            >
              <Ionicons
                name="add-circle-outline"
                size={19}
                color="#FFFFFF"
              />
              <Text style={styles.emptyButtonText}>Create Event</Text>
            </TouchableOpacity>
          </View>
        ) : (
          filteredEvents.map((item, index) => (
            <View
              key={String(item.id ?? index)}
              style={styles.eventCard}
            >
              <View style={styles.cardAccent} />

              <View style={styles.eventInfo}>
                <View style={styles.eventTitleRow}>
                  <Text style={styles.eventTitle}>
                    {item.title || "Untitled Event"}
                  </Text>

                  {item.date && (
                    <View style={styles.eventStatus}>
                      <Text style={styles.eventStatusText}>
                        {item.date >= today ? "Upcoming" : "Completed"}
                      </Text>
                    </View>
                  )}
                </View>

                <View style={styles.detailRow}>
                  <View style={styles.detailIcon}>
                    <Ionicons
                      name="calendar-outline"
                      size={15}
                      color="#d9c199"
                    />
                  </View>

                  <Text style={styles.detailText}>
                    {formatDate(item.date)}
                  </Text>
                </View>

                {item.time ? (
                  <View style={styles.detailRow}>
                    <View style={styles.detailIcon}>
                      <Ionicons
                        name="time-outline"
                        size={15}
                        color="#d9c199"
                      />
                    </View>

                    <Text style={styles.detailText}>{item.time}</Text>
                  </View>
                ) : null}

                {item.category ? (
                  <View style={styles.categoryContainer}>
                    <Ionicons
                      name="pricetag-outline"
                      size={12}
                      color="#7C3AED"
                    />

                    <Text style={styles.categoryText}>
                      {item.category}
                    </Text>
                  </View>
                ) : null}

                {item.description ? (
                  <Text style={styles.description} numberOfLines={2}>
                    {item.description}
                  </Text>
                ) : null}
              </View>

              {/* ACTION BUTTONS */}
              <View style={styles.actionContainer}>
                <TouchableOpacity
                  style={styles.editButton}
                  onPress={() => handleUpdate(item)}
                  activeOpacity={0.7}
                  accessibilityRole="button"
                  accessibilityLabel={`Edit ${item.title || "event"}`}
                >
                  <Ionicons
                    name="create-outline"
                    size={19}
                    color="#d9c199"
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => handleDelete(item)}
                  activeOpacity={0.7}
                  accessibilityRole="button"
                  accessibilityLabel={`Delete ${item.title || "event"}`}
                >
                  <Ionicons
                    name="trash-outline"
                    size={19}
                    color="#EF4444"
                  />
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F6FC",
   
  },

  header: {
    backgroundColor: "#d9c199",
    paddingHorizontal: 15,
    paddingTop: Platform.OS === "android" ? 25 : 35,
    paddingBottom: 12,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 5,
    shadowColor: "#4C1D95",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    paddingTop:40,
  },

  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  brandContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  logoContainer: {
    width: 45,
    height: 45,
    borderRadius: 13,
    backgroundColor: "#FFFFFF",
    overflow: "hidden",
    marginRight: 12,
    elevation: 3,
    shadowColor: "#6D28D9",
    shadowOpacity: 0.15,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },

  logo: {
    width: "100%",
    height: "100%",
  },

  brandName: {
    fontSize: 16,
    fontWeight: "900",
    color: "#970c10",
    letterSpacing: 2,
  },

  brandSubtitle: {
    fontSize: 9,
    fontWeight: "700",
    color: "#970c10",
    letterSpacing: 1.8,
    marginTop: 3,
  },

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: "#970c10",
    alignItems: "center",
    justifyContent: "center",
  },

  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 25,
  },

  headerTitle: {
    fontSize: 27,
    fontWeight: "900",
    color: "#970c10",
    letterSpacing: 0.3,
  },

  headerSubtitle: {
    fontSize: 12,
    color: "#970c10",
    marginTop: 5,
  },

  addButton: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: "#970c10",
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
    shadowColor: "#7C3AED",
    shadowOpacity: 0.3,
    shadowRadius: 7,
    shadowOffset: { width: 0, height: 4 },
  },

  countBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "#d9c199",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 17,
    gap: 6,
  },

  countText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#970c10",
  },

  list: {
    flex: 1,
  },

  listContent: {
    paddingHorizontal: 17,
    paddingTop: 20,
    paddingBottom: 40,
    flexGrow: 1,
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 15,
    height: 53,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#970c10",
    elevation: 2,
    shadowColor: "#4C1D95",
    shadowOpacity: 0.04,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },

  searchInput: {
    flex: 1,
    marginLeft: 11,
    fontSize: 14,
    color: "black",
  },

  filterHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 25,
    marginBottom: 12,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#970c10",
  },

  filterHint: {
    fontSize: 11,
    color: "black",
  },

  filterContainer: {
    flexDirection: "row",
    gap: 9,
    marginBottom: 18,
  },

  filterButton: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 11,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#EEE7F7",
  },

  activeFilterButton: {
    backgroundColor: "#d9c199",
    borderColor: "#970c10",
    elevation: 3,
    shadowColor: "#7C3AED",
    shadowOpacity: 0.2,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },

  filterText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#970c10",
  },

  activeFilterText: {
    color: "#970c10",
  },

  eventCard: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    padding: 15,
    marginBottom: 13,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "#F0EAF7",
    elevation: 3,
    shadowColor: "#4C1D95",
    shadowOpacity: 0.06,
    shadowRadius: 7,
    shadowOffset: { width: 0, height: 3 },
  },

  cardAccent: {
    width: 4,
    borderRadius: 5,
    backgroundColor: "#970c10",
    marginRight: 12,
  },

  eventInfo: {
    flex: 1,
    minWidth: 0,
  },

  eventTitleRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 12,
    gap: 6,
  },

  eventTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: "800",
    color: "#970c10",
  },

  eventStatus: {
    backgroundColor: "#d9c199",
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 7,
  },

  eventStatusText: {
    fontSize: 9,
    fontWeight: "700",
    color: "#970c10",
  },

  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },

  detailIcon: {
    width: 25,
    height: 25,
    borderRadius: 8,
    backgroundColor: "#F5F0FF",
    alignItems: "center",
    justifyContent: "center",
  },

  detailText: {
    fontSize: 12,
    color: "black",
    marginLeft: 8,
    fontWeight: "500",
  },

  categoryContainer: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "#F3E8FF",
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 8,
    marginTop: 4,
    gap: 5,
  },

  categoryText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#970c10",
  },

  description: {
    fontSize: 12,
    color: "black",
    marginTop: 9,
    lineHeight: 18,
  },

  actionContainer: {
    alignItems: "center",
    gap: 8,
    marginLeft: 8,
  },

  editButton: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: "#F3E8FF",
    alignItems: "center",
    justifyContent: "center",
  },

  deleteButton: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: "#FEECEC",
    alignItems: "center",
    justifyContent: "center",
  },

  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 25,
    minHeight: 330,
  },

  emptyIconContainer: {
    width: 90,
    height: 90,
    borderRadius: 28,
    backgroundColor: "#F3E8FF",
    alignItems: "center",
    justifyContent: "center",
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#252033",
    marginTop: 18,
  },

  emptySubtitle: {
    fontSize: 13,
    color: "#91889D",
    textAlign: "center",
    lineHeight: 21,
    marginTop: 9,
  },

  emptyButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#7C3AED",
    paddingHorizontal: 22,
    paddingVertical: 13,
    borderRadius: 13,
    marginTop: 22,
    gap: 8,
    elevation: 4,
    shadowColor: "#7C3AED",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },

  emptyButtonText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 13,
  },
});
