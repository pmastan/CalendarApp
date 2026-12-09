
import { Platform } from "react-native";
import * as Notifications from "expo-notifications";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export const configureNotifications = async () => {
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("event-reminders", {
      name: "Event Reminders",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#7C3AED",
    });
  }
};

export const requestReminderPermission = async () => {
  await configureNotifications();

  const current = await Notifications.getPermissionsAsync();

  if (current.granted) return true;

  const permission = await Notifications.requestPermissionsAsync();

  return permission.granted;
};

const getEventDateTime = (event) => {
  if (!event.date || !event.time) return null;

  const dateParts = event.date.split("-").map(Number);

  if (
    dateParts.length !== 3 ||
    dateParts.some(Number.isNaN)
  ) {
    return null;
  }

  const [year, month, day] = dateParts;

  const match = event.time.trim().match(
    /^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i
  );

  if (!match) return null;

  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const period = match[3]?.toUpperCase();

  if (minutes > 59) return null;

  if (period) {
    if (hours < 1 || hours > 12) return null;

    if (period === "PM" && hours !== 12) hours += 12;
    if (period === "AM" && hours === 12) hours = 0;
  } else if (hours > 23) {
    return null;
  }

  const eventDate = new Date(
    year,
    month - 1,
    day,
    hours,
    minutes,
    0,
    0
  );

  if (
    eventDate.getFullYear() !== year ||
    eventDate.getMonth() !== month - 1 ||
    eventDate.getDate() !== day
  ) {
    return null;
  }

  return eventDate;
};

export const scheduleEventReminder = async (event) => {
  const reminderMinutes = Number(event.reminderMinutes ?? 30);

  if (reminderMinutes <= 0) return null;

  const eventDate = getEventDateTime(event);

  if (!eventDate) return null;

  const reminderDate = new Date(
    eventDate.getTime() - reminderMinutes * 60 * 1000
  );

  if (reminderDate.getTime() <= Date.now()) return null;

  const notificationId =
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "ASPIRE Calendar Reminder",
        body: `${event.title} starts in ${formatReminder(reminderMinutes)}.`,
        sound: true,
        data: {
          eventId: String(event.id),
        },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: reminderDate,
        channelId: "event-reminders",
      },
    });

  return notificationId;
};

const formatReminder = (minutes) => {
  if (minutes === 1440) return "1 day";
  if (minutes === 60) return "1 hour";

  return `${minutes} minutes`;
};

export const cancelEventReminder = async (notificationId) => {
  if (!notificationId) return;

  await Notifications.cancelScheduledNotificationAsync(
    notificationId
  );
};