import React from "react";
import { View, StyleSheet } from "react-native";
import { Skeleton } from "@/components/Skeleton";

const NotificationCardSkeleton = () => (
  <View style={styles.card}>
    <Skeleton width={46} height={46} borderRadius={14} />
    <View style={styles.body}>
      <Skeleton width={140} height={13} borderRadius={6} style={{ marginBottom: 8 }} />
      <Skeleton width="100%" height={10} borderRadius={5} style={{ marginBottom: 5 }} />
      <Skeleton width="70%" height={10} borderRadius={5} style={{ marginBottom: 8 }} />
      <Skeleton width={55} height={9} borderRadius={4} />
    </View>
  </View>
);

export const NotificationsSkeleton = () => (
  <View style={styles.container}>
    <Skeleton width={30} height={12} borderRadius={6} style={{ marginBottom: 12 }} />
    <NotificationCardSkeleton />
    <NotificationCardSkeleton />
    <Skeleton width={55} height={12} borderRadius={6} style={{ marginTop: 4, marginBottom: 12 }} />
    <NotificationCardSkeleton />
    <NotificationCardSkeleton />
    <NotificationCardSkeleton />
  </View>
);

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 4,
  },
  card: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 14,
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 1,
  },
  body: {
    flex: 1,
  },
});
