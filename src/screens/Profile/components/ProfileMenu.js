import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import color from "@/constant/color";

const MENU_ITEMS = [
  { icon: "calendar-outline", label: "My Appointments" },
  { icon: "document-text-outline", label: "Medical Records" },
  { icon: "heart-outline", label: "Saved Doctors" },
  { icon: "notifications-outline", label: "Notifications" },
  { icon: "shield-checkmark-outline", label: "Privacy & Security" },
  { icon: "help-circle-outline", label: "Help & Support" },
];

const MenuItem = ({ icon, label }) => (
  <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
    <View style={styles.menuIconWrap}>
      <Ionicons name={icon} size={20} color={color.primaryColor} />
    </View>
    <Text style={styles.menuLabel}>{label}</Text>
    <Ionicons name="chevron-forward" size={18} color="#ccc" />
  </TouchableOpacity>
);

export const ProfileMenu = () => (
  <View style={styles.menuCard}>
    {MENU_ITEMS.map((item, index) => (
      <React.Fragment key={item.label}>
        <MenuItem icon={item.icon} label={item.label} />
        {index < MENU_ITEMS.length - 1 && <View style={styles.separator} />}
      </React.Fragment>
    ))}
  </View>
);

const styles = StyleSheet.create({
  menuCard: {
    marginHorizontal: 20,
    backgroundColor: color.white,
    borderRadius: 18,
    paddingVertical: 4,
    marginBottom: 18,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 18,
  },
  menuIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: color.primaryLight,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  menuLabel: {
    flex: 1,
    fontSize: 14,
    fontWeight: "500",
    color: color.black,
  },
  separator: {
    height: 1,
    backgroundColor: color.primaryLight,
    marginLeft: 68,
  },
});
