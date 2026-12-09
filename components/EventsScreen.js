
import React, { useMemo, useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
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

  const today = getToday();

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

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={onBack}
        >
          <Ionicons name="arrow-back" size={24} color="#6D28D9" />
        </TouchableOpacity>

        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>My Events</Text>
          <Text style={styles.headerSubtitle}>
            {filteredEvents.length} events found
          </Text>
        </View>

        <TouchableOpacity
          style={styles.addButton}
          onPress={onCreate}
        >
          <Ionicons name="add" size={25} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Ionicons
          name="search-outline"
          size={21}
          color="#888888"
        />

        <TextInput
          style={styles.searchInput}
          placeholder="Search title, category, date..."
          placeholderTextColor="#999999"
          value={searchText}
          onChangeText={setSearchText}
          returnKeyType="search"
        />

        {searchText.length > 0 && (
          <TouchableOpacity onPress={() => setSearchText("")}>
            <Ionicons
              name="close-circle"
              size={21}
              color="#888888"
            />
          </TouchableOpacity>
        )}
      </View>

      {/* Filters */}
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

      {/* Events */}
      <ScrollView
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {filteredEvents.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons
              name="calendar-outline"
              size={55}
              color="#C4B5FD"
            />

            <Text style={styles.emptyTitle}>
              No Events Found
            </Text>

            <Text style={styles.emptySubtitle}>
              Try another search or filter, or create a new event.
            </Text>

            <TouchableOpacity
              style={styles.emptyButton}
              onPress={onCreate}
            >
              <Text style={styles.emptyButtonText}>
                Create Event
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          filteredEvents.map((item) => (
            <View key={String(item.id)} style={styles.eventCard}>
              <View style={styles.eventInfo}>
                <Text style={styles.eventTitle}>
                  {item.title || "Untitled Event"}
                </Text>

                <View style={styles.detailRow}>
                  <Ionicons
                    name="calendar-outline"
                    size={16}
                    color="#7C3AED"
                  />
                  <Text style={styles.detailText}>
                    {formatDate(item.date)}
                  </Text>
                </View>

                {item.time ? (
                  <View style={styles.detailRow}>
                    <Ionicons
                      name="time-outline"
                      size={16}
                      color="#7C3AED"
                    />
                    <Text style={styles.detailText}>
                      {item.time}
                    </Text>
                  </View>
                ) : null}

                {item.category ? (
                  <View style={styles.categoryContainer}>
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

              <View style={styles.actionContainer}>
                <TouchableOpacity
                  style={styles.editButton}
                  onPress={() => onUpdate(item)}
                >
                  <Ionicons
                    name="create-outline"
                    size={21}
                    color="#6D28D9"
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => onDelete(item)}
                >
                  <Ionicons
                    name="trash-outline"
                    size={21}
                    color="#EF4444"
                  />
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F6FC",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingTop: 45,
    paddingBottom: 20,
    backgroundColor: "#FFFFFF",
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#F3E8FF",
    alignItems: "center",
    justifyContent: "center",
  },

  headerText: {
    flex: 1,
    marginLeft: 12,
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#252033",
  },

  headerSubtitle: {
    fontSize: 13,
    color: "#888888",
    marginTop: 3,
  },

  addButton: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: "#7C3AED",
    alignItems: "center",
    justifyContent: "center",
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 16,
    marginTop: 18,
    paddingHorizontal: 14,
    height: 52,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E9E3F2",
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: "#252033",
  },

  filterContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    marginTop: 17,
    marginBottom: 10,
    gap: 10,
  },

  filterButton: {
    paddingVertical: 9,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E9E3F2",
  },

  activeFilterButton: {
    backgroundColor: "#7C3AED",
    borderColor: "#7C3AED",
  },

  filterText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#666666",
  },

  activeFilterText: {
    color: "#FFFFFF",
  },

  list: {
    flex: 1,
  },

  listContent: {
    padding: 16,
    paddingBottom: 35,
    flexGrow: 1,
  },

  eventCard: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    padding: 16,
    marginBottom: 13,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#EEE8F5",
    elevation: 2,
  },

  eventInfo: {
    flex: 1,
  },

  eventTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#252033",
    marginBottom: 10,
  },

  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 7,
  },

  detailText: {
    fontSize: 13,
    color: "#666666",
    marginLeft: 8,
  },

  categoryContainer: {
    alignSelf: "flex-start",
    backgroundColor: "#F3E8FF",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    marginTop: 4,
  },

  categoryText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#7C3AED",
  },

  description: {
    fontSize: 13,
    color: "#777777",
    marginTop: 8,
    lineHeight: 19,
  },

  actionContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginLeft: 8,
  },

  editButton: {
    width: 35,
    height: 35,
    borderRadius: 10,
    backgroundColor: "#F3E8FF",
    alignItems: "center",
    justifyContent: "center",
  },

  deleteButton: {
    width: 35,
    height: 35,
    borderRadius: 10,
    backgroundColor: "#FEE2E2",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 7,
  },

  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 25,
    minHeight: 300,
  },

  emptyTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#252033",
    marginTop: 15,
  },

  emptySubtitle: {
    fontSize: 13,
    color: "#888888",
    textAlign: "center",
    lineHeight: 20,
    marginTop: 8,
  },

  emptyButton: {
    backgroundColor: "#7C3AED",
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 20,
  },

  emptyButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 14,
  },
});
