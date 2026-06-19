import React from "react";
import { View, StyleSheet } from "react-native";
import { Skeleton } from "@/components/Skeleton";
import color from "@/constant/color";

const DoctorCardSkeleton = () => (
  <View style={styles.card}>
    <View style={styles.cardLeft}>
      {/* Avatar */}
      <Skeleton width={55} height={55} borderRadius={15} />
      <View style={styles.textGroup}>
        {/* Name */}
        <Skeleton width={130} height={14} borderRadius={7} />
        {/* Position */}
        <Skeleton width={90} height={11} borderRadius={6} style={{ marginTop: 8 }} />
      </View>
    </View>
    {/* Call button */}
    <Skeleton width={50} height={50} borderRadius={15} />
  </View>
);

export const DoctorSkeleton = () => (
  <View style={{ marginTop: 25 }}>
    <Skeleton width={120} height={18} borderRadius={8} style={{ marginBottom: 4 }} />
    <DoctorCardSkeleton />
    <DoctorCardSkeleton />
    <DoctorCardSkeleton />
  </View>
);

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 15,
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: color.white,
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowOffset: { height: 0.2, width: 0.2 },
    elevation: 1,
    borderRadius: 20,
  },
  cardLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  textGroup: {
    gap: 4,
  },
});
