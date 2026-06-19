import React from "react";
import { View, StyleSheet } from "react-native";
import { Skeleton } from "@/components/Skeleton";

export const ProfileAvatarSkeleton = () => (
  <View style={styles.wrapper}>
    <Skeleton width={88} height={88} borderRadius={44} />
    <Skeleton width={120} height={16} borderRadius={8} style={{ marginTop: 14 }} />
    <Skeleton width={160} height={12} borderRadius={6} style={{ marginTop: 8 }} />
    <Skeleton width={100} height={34} borderRadius={20} style={{ marginTop: 16 }} />
  </View>
);

const styles = StyleSheet.create({
  wrapper: {
    alignItems: "center",
    paddingVertical: 28,
  },
});
