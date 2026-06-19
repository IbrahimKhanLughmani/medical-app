import React from "react";
import { View, StyleSheet } from "react-native";
import { Skeleton } from "@/components/Skeleton";

const ROW = [0, 1, 2, 3];

const CategoryRow = () => (
  <View style={styles.row}>
    {ROW.map((i) => (
      <Skeleton key={i} width={60} height={60} borderRadius={20} />
    ))}
  </View>
);

export const CategorySkeleton = () => (
  <View style={{ marginTop: 25 }}>
    <Skeleton width={150} height={18} borderRadius={8} style={{ marginBottom: 4 }} />
    <CategoryRow />
    <CategoryRow />
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-around",
    gap: 25,
    marginTop: 18,
  },
});
