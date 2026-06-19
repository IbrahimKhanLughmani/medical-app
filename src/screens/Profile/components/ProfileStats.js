import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useSelector } from "react-redux";
import { ProfileStatsSkeleton } from "./ProfileStatsSkeleton";
import color from "@/constant/color";

export const ProfileStats = () => {
  const { data: user, loading } = useSelector((state) => state.user);

  if (loading || !user) return <ProfileStatsSkeleton />;

  return (
    <View style={styles.statsRow}>
      <View style={styles.statItem}>
        <Text style={styles.statValue}>{user?.appointments ?? "—"}</Text>
        <Text style={styles.statLabel}>Appointments</Text>
      </View>
      <View style={styles.statDivider} />
      <View style={styles.statItem}>
        <Text style={styles.statValue}>{user?.savedDoctors ?? "—"}</Text>
        <Text style={styles.statLabel}>Doctors</Text>
      </View>
      <View style={styles.statDivider} />
      <View style={styles.statItem}>
        <Text style={styles.statValue}>{user?.records ?? "—"}</Text>
        <Text style={styles.statLabel}>Records</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  statsRow: {
    flexDirection: "row",
    marginHorizontal: 20,
    backgroundColor: color.white,
    borderRadius: 18,
    paddingVertical: 18,
    marginBottom: 18,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statValue: {
    fontSize: 20,
    fontWeight: "700",
    color: color.primaryColor,
  },
  statLabel: {
    fontSize: 12,
    color: "#888",
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    backgroundColor: color.primaryLighter,
  },
});
