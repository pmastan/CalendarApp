
import React, { useEffect, useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  ActivityIndicator,
  Alert,
  ScrollView,
  Platform,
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

  // Cross-platform message helper.
  const showMessage = (title, message) => {
    if (Platform.OS === "web") {
      window.alert(`${title}\n\n${message}`);
    } else {
      Alert.alert(title, message);
    }
  };

  // Load saved events and initialize notifications.
  useEffect(() => {
    let isMounted = true;

    const loadEvents = async () => {
      try {
        const savedEvents = await getEvents();

        let loadedEvents = Array.isArray(savedEvents)
          ? savedEvents
          : [];

        if (isMounted) {
          setEvents(loadedEvents);
        }

        try {
          await configureNotifications();

          const permission =
            await Notifications.getPermissionsAsync();

          if (permission.granted) {
            const updatedEvents = [...loadedEvents];
            let changed = false;

            for (let i = 0; i < updatedEvents.length; i++) {
              const event = updatedEvents[i];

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
                  console.log("Reminder scheduling error:", error);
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
        } catch (error) {
          console.log("Notification initialization error:", error);
        }
      } catch (error) {
        console.log("Event loading error:", error);

        if (isMounted) {
          setEvents([]);

          showMessage(
            "Storage Error",
            "Unable to read saved events. Please check your storage setup."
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

  // Save or update event.
  const handleSaveEvent = async (eventData) => {
    const isEditing = Boolean(editingEvent);

    try {
      const eventId = isEditing
        ? editingEvent.id
        : eventData.id || String(Date.now());

      const existingEvent = events.find(
        (item) => String(item.id) === String(eventId)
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

      // Cancel previous notification when editing.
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

      // Schedule new reminder.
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

      const updatedEvents = isEditing
        ? events.map((item) =>
            String(item.id) === String(eventId)
              ? eventToSave
              : item
          )
        : [...events, eventToSave];

      await saveEvents(updatedEvents);

      setEvents(updatedEvents);
      setModalVisible(false);
      setEditingEvent(null);

      if (reminderMinutes === 0) {
        showMessage(
          "Success",
          "Event saved without a notification reminder."
        );
      } else if (!eventToSave.time) {
        showMessage(
          "Event Saved",
          "Event saved, but a reminder needs a valid event time."
        );
      } else if (!permissionGranted) {
        showMessage(
          "Event Saved",
          "Notifications are disabled. Enable notification permission on your device."
        );
      } else if (!reminderScheduled) {
        showMessage(
          "Event Saved",
          "A reminder could not be scheduled. Check that the reminder time is in the future."
        );
      } else {
        showMessage(
          "Success",
          isEditing
            ? "Event updated and reminder scheduled successfully."
            : "Event created and reminder scheduled successfully."
        );
      }
    } catch (error) {
      console.log("Save event error:", error);

      showMessage(
        "Error",
        "Unable to save your event. Please try again."
      );
    }
  };

  // Delete event.
  const handleDeleteEvent = async (event) => {
    if (!event || event.id === undefined || event.id === null) {
      showMessage("Error", "Invalid event. Event ID is missing.");
      return;
    }

    const deleteConfirmed = async () => {
      try {
        // Cancel the reminder if one exists.
        if (event.notificationId) {
          try {
            await cancelEventReminder(event.notificationId);
          } catch (error) {
            console.log("Notification cancellation error:", error);
          }
        }

        // Remove the selected event.
        const updatedEvents = events.filter(
          (item) => String(item.id) !== String(event.id)
        );

        // Check whether the event was found.
        if (updatedEvents.length === events.length) {
          showMessage(
            "Delete Failed",
            "The selected event could not be found. Please refresh the app and try again."
          );
          return;
        }

        // Save the updated list before updating the screen.
        await saveEvents(updatedEvents);

        setEvents(updatedEvents);

        showMessage(
          "Success",
          `"${event.title || "Event"}" was deleted successfully.`
        );
      } catch (error) {
        console.log("Delete event error:", error);

        showMessage(
          "Delete Failed",
          "Unable to delete this event. Please try again."
        );
      }
    };

    // Web browser confirmation.
    if (Platform.OS === "web") {
      const confirmed = window.confirm(
        `Are you sure you want to delete "${event.title || "this event"}"?`
      );

      if (confirmed) {
        await deleteConfirmed();
      }

      return;
    }

    // Android and iOS confirmation.
    Alert.alert(
      "Delete Event",
      `Are you sure you want to delete "${event.title || "this event"}"?`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: deleteConfirmed,
        },
      ]
    );
  };

  // Loading screen.
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#7C3AED" />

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
          <View style={styles.fixedHeader}>
            <Header
              onEventsPress={() => setCurrentScreen("events")}
            />
          </View>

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
