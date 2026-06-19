import React from "react";
import { View, StyleSheet } from "react-native";
import { Skeleton } from "@/components/Skeleton";
import color from "@/constant/color";

const StatItemSkeleton = () => (
  <View style={styles.statItem}>
    <Skeleton width={36} height={22} borderRadius={6} />
    <Skeleton width={70} height={11} borderRadius={5} style={{ marginTop: 6 }} />
  </View>
);

export const ProfileStatsSkeleton = () => (
  <View style={styles.statsRow}>
    <StatItemSkeleton />
    <View style={styles.divider} />
    <StatItemSkeleton />
    <View style={styles.divider} />
    <StatItemSkeleton />
  </View>
);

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
  divider: {
    width: 1,
    backgroundColor: color.primaryLighter,
  },
});
