
import React, { useEffect, useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  ActivityIndicator,
  Alert,
  ScrollView,
} from "react-native";

import * as Notifications from "expo-notifications";

import Header from "./components/Header";
import CalendarView from "./components/CalendarView";
import EventsScreen from "./components/EventsScreen";
import EventFormModal from "./components/EventFormModal";

import { getEvents, saveEvents } from "./utils/storage";

import {
  configureNotifications,
  requestReminderPermission,
  scheduleEventReminder,
  cancelEventReminder,
} from "./utils/eventNotifications";

const getToday = () => {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export default function App() {
  const [selectedDate, setSelectedDate] = useState(getToday());
  const [events, setEvents] = useState([]);
  const [currentScreen, setCurrentScreen] = useState("home");
  const [modalVisible, setModalVisible] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load events and prepare notification reminders.
  useEffect(() => {
    let isMounted = true;

    const loadEvents = async () => {
      let loadedEvents = [];

      try {
        // Load saved events first.
        const savedEvents = await getEvents();

        loadedEvents = Array.isArray(savedEvents)
          ? savedEvents
          : [];

        if (isMounted) {
          setEvents(loadedEvents);
        }

        // Notification setup should not prevent event loading.
        try {
          await configureNotifications();

          const permission =
            await Notifications.getPermissionsAsync();

          if (permission.granted) {
            const updatedEvents = [...loadedEvents];
            let changed = false;

            for (let i = 0; i < updatedEvents.length; i++) {
              const event = updatedEvents[i];

              // Zero means the user selected No Reminder.
              const reminderMinutes =
                event.reminderMinutes === undefined
                  ? 30
                  : Number(event.reminderMinutes);

              if (
                reminderMinutes > 0 &&
                !event.notificationId &&
                event.time
              ) {
                try {
                  const notificationId =
                    await scheduleEventReminder({
                      ...event,
                      reminderMinutes,
                    });

                  if (notificationId) {
                    updatedEvents[i] = {
                      ...event,
                      reminderMinutes,
                      notificationId,
                    };

                    changed = true;
                  }
                } catch (error) {
                  console.log(
                    "Reminder scheduling failed:",
                    error
                  );
                }
              }
            }

            if (changed) {
              await saveEvents(updatedEvents);

              loadedEvents = updatedEvents;

              if (isMounted) {
                setEvents(updatedEvents);
              }
            }
          }
        } catch (notificationError) {
          console.log(
            "Notification initialization error:",
            notificationError
          );
        }
      } catch (error) {
        console.log("Event loading error:", error);

        if (isMounted) {
          setEvents([]);

          Alert.alert(
            "Storage Error",
            "Unable to read saved events. Please check your storage setup and try again."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadEvents();

    return () => {
      isMounted = false;
    };
  }, []);

  // Open create event form.
  const handleCreateEvent = () => {
    setEditingEvent(null);
    setModalVisible(true);
  };

  // Open edit event form.
  const handleEditEvent = (event) => {
    setEditingEvent(event);
    setModalVisible(true);
  };

  // Create or update event and schedule selected reminder.
  const handleSaveEvent = async (eventData) => {
    const isEditing = Boolean(editingEvent);

    try {
      const eventId = isEditing
        ? editingEvent.id
        : eventData.id || String(Date.now());

      const existingEvent = events.find(
        (item) => item.id === eventId
      );

      const reminderMinutes = Number(
        eventData.reminderMinutes ?? 30
      );

      let eventToSave = {
        ...eventData,
        id: eventId,
        reminderMinutes,
        notificationId: null,
      };

      // Cancel old reminder before replacing it.
      if (existingEvent?.notificationId) {
        try {
          await cancelEventReminder(
            existingEvent.notificationId
          );
        } catch (error) {
          console.log("Old reminder cancellation error:", error);
        }
      }

      let permissionGranted = false;
      let reminderScheduled = false;

      // Schedule only when a reminder is selected.
      if (reminderMinutes > 0 && eventToSave.time) {
        try {
          permissionGranted =
            await requestReminderPermission();

          if (permissionGranted) {
            const notificationId =
              await scheduleEventReminder(eventToSave);

            if (notificationId) {
              eventToSave = {
                ...eventToSave,
                notificationId,
              };

              reminderScheduled = true;
            }
          }
        } catch (error) {
          console.log("Reminder scheduling error:", error);
        }
      }

      // Update or add event.
      const updatedEvents = isEditing
        ? events.map((item) =>
            item.id === eventId ? eventToSave : item
          )
        : [...events, eventToSave];

      // Save to local storage.
      await saveEvents(updatedEvents);

      setEvents(updatedEvents);
      setModalVisible(false);
      setEditingEvent(null);

      if (reminderMinutes === 0) {
        Alert.alert(
          "Success",
          "Event saved without a notification reminder."
        );
      } else if (!eventToSave.time) {
        Alert.alert(
          "Event Saved",
          "Event saved, but a reminder needs a valid event time."
        );
      } else if (!permissionGranted) {
        Alert.alert(
          "Event Saved",
          "Notifications are disabled. Enable notification permission in your phone settings to receive reminders."
        );
      } else if (!reminderScheduled) {
        Alert.alert(
          "Event Saved",
          "A reminder could not be scheduled. Check that the selected reminder time is still in the future."
        );
      } else {
        Alert.alert(
          "Success",
          isEditing
            ? "Event updated and reminder scheduled successfully."
            : "Event created and reminder scheduled successfully."
        );
      }
    } catch (error) {
      console.log("Save event error:", error);

      Alert.alert(
        "Error",
        "Unable to save your event. Please try again."
      );
    }
  };

  // Delete event and cancel its reminder.
  const handleDeleteEvent = (event) => {
    Alert.alert(
      "Delete Event",
      `Are you sure you want to delete "${event.title}"?`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              if (event.notificationId) {
                await cancelEventReminder(
                  event.notificationId
                );
              }

              const updatedEvents = events.filter(
                (item) => item.id !== event.id
              );

              await saveEvents(updatedEvents);

              setEvents(updatedEvents);

              Alert.alert(
                "Success",
                "Event and its reminder deleted successfully."
              );
            } catch (error) {
              console.log("Delete event error:", error);

              Alert.alert(
                "Error",
                "Unable to delete event. Please try again."
              );
            }
          },
        },
      ]
    );
  };

  // Loading screen.
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator
          size="large"
          color="#7C3AED"
        />

        <Text style={styles.loadingText}>
          Loading Calendar...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#FFFFFF"
        barStyle="dark-content"
      />

      {currentScreen === "home" ? (
        <>
          {/* Fixed Header */}
          <View style={styles.fixedHeader}>
            <Header
              onEventsPress={() => setCurrentScreen("events")}
            />
          </View>

          {/* Scrollable Calendar */}
          <ScrollView
            style={styles.homeScreen}
            contentContainerStyle={styles.homeContent}
            showsVerticalScrollIndicator={false}
            nestedScrollEnabled={true}
            keyboardShouldPersistTaps="handled"
          >
            <CalendarView
              selectedDate={selectedDate}
              onDateChange={setSelectedDate}
              events={events.reduce((acc, event) => {
                if (!event.date) return acc;

                if (!acc[event.date]) {
                  acc[event.date] = [];
                }

                acc[event.date].push(event);

                return acc;
              }, {})}
            />
          </ScrollView>
        </>
      ) : (
        <EventsScreen
          events={events}
          onCreate={handleCreateEvent}
          onUpdate={handleEditEvent}
          onDelete={handleDeleteEvent}
          onBack={() => setCurrentScreen("home")}
        />
      )}

      {/* Create / Edit Event Modal */}
      <EventFormModal
        visible={modalVisible}
        event={editingEvent}
        onClose={() => {
          setModalVisible(false);
          setEditingEvent(null);
        }}
        onSave={handleSaveEvent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F6FC",
  },

  fixedHeader: {
    backgroundColor: "#FFFFFF",
    zIndex: 10,
    elevation: 5,
  },

  homeScreen: {
    flex: 1,
  },

  homeContent: {
    flexGrow: 1,
    paddingBottom: 30,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },

  loadingText: {
    marginTop: 12,
    color: "#777777",
    fontSize: 14,
  },
});