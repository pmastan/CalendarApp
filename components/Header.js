
import React from "react";

import {
  View,
  Text,
  Image,
  TouchableOpacity,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import styles from "./Header.styles";

export default function Header({
  onEventsPress,
  onMenuPress,
}) {
  const date = new Date();

  const formattedDate = date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <View style={styles.container}>
      <View style={styles.headerContent}>

        {/* Aspire Branding */}
        <View style={styles.brandRow}>

          {/* Company Logo */}
          <View style={styles.logoContainer}>
            <Image
              source={require("../assets/LOGO.png")}
              style={styles.logoImage}
              resizeMode="contain"
            />
          </View>

          {/* Company Name */}
          <View>
            <Text style={styles.brand}>
              ASPIRE
            </Text>

            <Text style={styles.brandSubtitle}>
              SMART PLANNING
            </Text>
          </View>

        </View>

        {/* Calendar Title and Date */}
        <View style={styles.titleDateRow}>
          <Text style={styles.title}>
            Calendar
          </Text>

          <Text style={styles.date}>
            {formattedDate}
          </Text>
        </View>

      </View>

      {/* Top Right Icons */}
      <View style={styles.topRightIcons}>

        {/* Notification */}
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => console.log("Notification pressed")}
          activeOpacity={0.7}
        >
          <Ionicons
            name="notifications-outline"
            size={24}
            color="#970c10"
          />

          <View style={styles.notificationDot} />
        </TouchableOpacity>

        {/* Events */}
        <TouchableOpacity
          style={styles.iconButton}
          onPress={onEventsPress}
          activeOpacity={0.7}
        >
          <Ionicons
            name="calendar-outline"
            size={24}
            color="#970c10"
          />
        </TouchableOpacity>

        {/* Hamburger Menu */}
        <TouchableOpacity
          style={styles.iconButton}
          onPress={onMenuPress}
          activeOpacity={0.7}
        >
          <Ionicons
            name="menu-outline"
            size={28}
            color="#970c10"
          />
        </TouchableOpacity>

      </View>
    </View>
  );
}
