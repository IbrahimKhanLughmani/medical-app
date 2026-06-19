import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useSelector } from "react-redux";
import { ProfileAvatarSkeleton } from "./ProfileAvatarSkeleton";
import color from "@/constant/color";

export const ProfileAvatar = () => {
  const { data: user, loading } = useSelector((state) => state.user);

  if (loading || !user) return <ProfileAvatarSkeleton />;

  return (
    <View style={styles.avatarSection}>
      <View style={styles.avatarCircle}>
        <Text style={styles.avatarInitials}>{user?.initials ?? "—"}</Text>
      </View>
      <Text style={styles.name}>{user?.name ?? ""}</Text>
      <Text style={styles.email}>{user?.email ?? ""}</Text>
      <TouchableOpacity style={styles.editButton} activeOpacity={0.8}>
        <Text style={styles.editButtonText}>Edit Profile</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  avatarSection: {
    alignItems: "center",
    paddingVertical: 28,
  },
  avatarCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: color.primaryColor,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
    shadowColor: color.primaryColor,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  avatarInitials: {
    fontSize: 30,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: 1,
  },
  name: {
    fontSize: 20,
    fontWeight: "700",
    color: color.black,
    marginBottom: 4,
  },
  email: {
    fontSize: 13,
    color: "#888",
    marginBottom: 16,
  },
  editButton: {
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: color.primaryColor,
  },
  editButtonText: {
    color: color.primaryColor,
    fontSize: 13,
    fontWeight: "600",
  },
});
