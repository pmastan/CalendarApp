
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "ASPIRE_CALENDAR_EVENTS";

// Load events from phone storage.
export const getEvents = async () => {
  try {
    const storedData = await AsyncStorage.getItem(STORAGE_KEY);

    if (storedData === null) {
      return [];
    }

    const parsedData = JSON.parse(storedData);

    if (!Array.isArray(parsedData)) {
      console.log("Invalid event storage format.");
      return [];
    }

    return parsedData;
  } catch (error) {
    console.log("Error loading events:", error);

    // Do not crash the app if stored JSON is damaged.
    if (error instanceof SyntaxError) {
      console.log(
        "Saved event data is invalid JSON. Starting with an empty event list."
      );

      return [];
    }

    // Allow App.js to handle actual storage read failures.
    throw error;
  }
};

// Save events to phone storage.
export const saveEvents = async (events) => {
  try {
    if (!Array.isArray(events)) {
      throw new Error("Events must be an array.");
    }

    const jsonData = JSON.stringify(events);

    await AsyncStorage.setItem(STORAGE_KEY, jsonData);

    return true;
  } catch (error) {
    console.log("Error saving events:", error);
    throw error;
  }
};

// Clear all saved events.
// Use only when you intentionally want to remove them.
export const clearEvents = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.log("Error clearing events:", error);
    throw error;
  }
};