import React from "react";
import { View, StyleSheet } from "react-native";
import { Skeleton } from "@/components/Skeleton";

const AppointmentCardSkeleton = () => (
  <View style={styles.card}>
    <View style={styles.cardLeft}>
      <Skeleton width={52} height={52} borderRadius={14} />
      <View style={styles.textGroup}>
        <Skeleton width={130} height={14} borderRadius={7} />
        <Skeleton width={90} height={11} borderRadius={5} style={{ marginTop: 6 }} />
        <Skeleton width={70} height={10} borderRadius={5} style={{ marginTop: 6 }} />
      </View>
    </View>
    <Skeleton width={68} height={30} borderRadius={20} />
  </View>
);

export const AppointmentsSkeleton = () => (
  <View>
    <Skeleton width={90} height={14} borderRadius={7} style={{ marginTop: 24, marginBottom: 14 }} />
    <AppointmentCardSkeleton />
    <AppointmentCardSkeleton />
    <Skeleton width={110} height={14} borderRadius={7} style={{ marginTop: 10, marginBottom: 14 }} />
    <AppointmentCardSkeleton />
  </View>
);

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
  },
  cardLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  textGroup: {
    gap: 2,
  },
});
