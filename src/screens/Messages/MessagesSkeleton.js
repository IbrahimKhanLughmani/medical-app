import React from "react";
import { View, StyleSheet } from "react-native";
import { Skeleton } from "@/components/Skeleton";

const MessageRowSkeleton = () => (
  <View style={styles.row}>
    <Skeleton width={52} height={52} borderRadius={16} />
    <View style={styles.rowBody}>
      <View style={styles.rowTop}>
        <Skeleton width={120} height={13} borderRadius={6} />
        <Skeleton width={40} height={11} borderRadius={5} />
      </View>
      <Skeleton width={190} height={11} borderRadius={5} style={{ marginTop: 6 }} />
    </View>
  </View>
);

export const MessagesSkeleton = () => (
  <View style={styles.container}>
    {[...Array(6)].map((_, i) => (
      <View key={i}>
        <MessageRowSkeleton />
        {i < 5 && <View style={styles.separator} />}
      </View>
    ))}
  </View>
);

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    gap: 14,
  },
  rowBody: {
    flex: 1,
  },
  rowTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  separator: {
    height: 1,
    backgroundColor: "#F5F5F5",
    marginLeft: 66,
  },
});
