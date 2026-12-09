
import React, { useEffect, useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  ScrollView,
  StyleSheet,
  Alert,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

const REMINDER_OPTIONS = [
  { label: "No reminder", value: 0 },
  { label: "5 minutes before", value: 5 },
  { label: "10 minutes before", value: 10 },
  { label: "30 minutes before", value: 30 },
  { label: "1 hour before", value: 60 },
  { label: "1 day before", value: 1440 },
];

const getToday = () => {
  const date = new Date();

  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
};

export default function EventFormModal({
  visible,
  event,
  onClose,
  onSave,
}) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(getToday());
  const [time, setTime] = useState("");
  const [description, setDescription] = useState("");
  const [reminderMinutes, setReminderMinutes] = useState(30);

  useEffect(() => {
    if (visible) {
      setTitle(event?.title || "");
      setDate(event?.date || getToday());
      setTime(event?.time || "");
      setDescription(event?.description || "");
      setReminderMinutes(
        event?.reminderMinutes !== undefined
          ? event.reminderMinutes
          : 30
      );
    }
  }, [visible, event]);

  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert("Required", "Please enter event title.");
      return;
    }

    if (!date.trim()) {
      Alert.alert("Required", "Please enter event date.");
      return;
    }

    const validDate = /^\d{4}-\d{2}-\d{2}$/.test(date.trim());

    if (!validDate) {
      Alert.alert("Invalid Date", "Use YYYY-MM-DD format.");
      return;
    }

    if (time.trim()) {
      const validTime = /^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i.test(
        time.trim()
      );

      if (!validTime) {
        Alert.alert(
          "Invalid Time",
          "Enter time like 10:30 AM or 14:30."
        );
        return;
      }
    }

    onSave({
      id: event?.id || String(Date.now()),
      title: title.trim(),
      date: date.trim(),
      time: time.trim(),
      description: description.trim(),
      reminderMinutes,
    });
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <View style={styles.header}>
            <Text style={styles.heading}>
              {event ? "Edit Event" : "Create Event"}
            </Text>

            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={26} color="#333333" />
            </TouchableOpacity>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <Text style={styles.label}>Event Title *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter event title"
              value={title}
              onChangeText={setTitle}
            />

            <Text style={styles.label}>Event Date *</Text>
            <TextInput
              style={styles.input}
              placeholder="YYYY-MM-DD"
              value={date}
              onChangeText={setDate}
              autoCapitalize="none"
            />

            <Text style={styles.label}>Event Time</Text>
            <TextInput
              style={styles.input}
              placeholder="Example: 10:30 AM"
              value={time}
              onChangeText={setTime}
            />

            <Text style={styles.label}>Description</Text>
            <TextInput
              style={[styles.input, styles.descriptionInput]}
              placeholder="Enter event description"
              value={description}
              onChangeText={setDescription}
              multiline
              textAlignVertical="top"
            />

            <Text style={styles.label}>Notification Reminder</Text>
            <Text style={styles.helper}>
              When should we remind you?
            </Text>

            <View style={styles.reminderContainer}>
              {REMINDER_OPTIONS.map((option) => {
                const selected =
                  reminderMinutes === option.value;

                return (
                  <TouchableOpacity
                    key={option.value}
                    style={[
                      styles.reminderOption,
                      selected && styles.selectedReminder,
                    ]}
                    onPress={() =>
                      setReminderMinutes(option.value)
                    }
                  >
                    <Ionicons
                      name={
                        selected
                          ? "radio-button-on"
                          : "radio-button-off"
                      }
                      size={19}
                      color={selected ? "#7C3AED" : "#999999"}
                    />

                    <Text
                      style={[
                        styles.reminderText,
                        selected && styles.selectedReminderText,
                      ]}
                    >
                      {option.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <TouchableOpacity
              style={styles.saveButton}
              onPress={handleSave}
            >
              <Text style={styles.saveButtonText}>
                {event ? "Update Event" : "Save Event"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={onClose}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "flex-end",
  },

  modalContainer: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 20,
    maxHeight: "90%",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  heading: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#252033",
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333333",
    marginBottom: 8,
    marginTop: 14,
  },

  input: {
    borderWidth: 1,
    borderColor: "#E5DDF0",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 14,
    color: "#252033",
    backgroundColor: "#FFFFFF",
  },

  descriptionInput: {
    height: 85,
  },

  helper: {
    fontSize: 12,
    color: "#888888",
    marginBottom: 10,
  },

  reminderContainer: {
    backgroundColor: "#F8F6FC",
    borderRadius: 13,
    padding: 10,
  },

  reminderOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 11,
    paddingHorizontal: 8,
  },

  selectedReminder: {
    backgroundColor: "#F0E7FF",
    borderRadius: 9,
  },

  reminderText: {
    fontSize: 14,
    color: "#555555",
    marginLeft: 11,
  },

  selectedReminderText: {
    color: "#6D28D9",
    fontWeight: "bold",
  },

  saveButton: {
    backgroundColor: "#7C3AED",
    borderRadius: 12,
    padding: 15,
    alignItems: "center",
    marginTop: 22,
  },

  saveButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 15,
  },

  cancelButton: {
    padding: 14,
    alignItems: "center",
    marginBottom: 10,
  },

  cancelButtonText: {
    color: "#777777",
    fontWeight: "600",
  },
});