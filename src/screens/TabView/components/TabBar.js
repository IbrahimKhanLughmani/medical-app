import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import color from "@/constant/color";

const TABS = [
  { key: "Home",          icon: "home",                  iconActive: "home",                  label: "Home" },
  { key: "Calendar",      icon: "calendar-outline",       iconActive: "calendar",              label: "Calendar" },
  { key: "Messages",      icon: "chatbubble-outline",     iconActive: "chatbubble",            label: "Messages" },
  { key: "Notifications", icon: "notifications-outline",  iconActive: "notifications",         label: "Alerts" },
  { key: "Profile",       icon: "person-outline",         iconActive: "person",                label: "Profile" },
];

export const TabBar = ({ activeTab, onTabChange }) => (
  <View style={styles.wrapper}>
    {TABS.map((tab) => {
      const isActive = activeTab === tab.key;
      return (
        <TouchableOpacity
          key={tab.key}
          onPress={() => onTabChange(tab.key)}
          activeOpacity={0.7}
        >
          <View style={[styles.tab, isActive && styles.tabActive]}>
            <Ionicons
              name={isActive ? tab.iconActive : tab.icon}
              size={22}
              color={isActive ? color.primaryColor : "#aaa"}
            />
            {isActive && <Text style={styles.label}>{tab.label}</Text>}
          </View>
        </TouchableOpacity>
      );
    })}
  </View>
);

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    height: Platform.OS === "ios" ? 80 : 70,
    paddingBottom: Platform.OS === "ios" ? 17 : 5,
    paddingHorizontal: 12,
    backgroundColor: color.white,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: -2 },
    shadowRadius: 6,
    elevation: 8,
  },
  tab: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 30,
  },
  tabActive: {
    backgroundColor: color.primaryLight,
  },
  label: {
    fontSize: 12,
    color: color.primaryColor,
    fontWeight: "600",
  },
});
