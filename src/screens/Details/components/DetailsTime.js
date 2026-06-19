import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useState } from "react";
import color from "@/constant/color";
import { ScreenTitle } from "@/components/ScreenTitle";

const TIME_SLOTS = [
  { label: "09:00 AM", value: "09:00", available: true },
  { label: "09:30 AM", value: "09:30", available: false },
  { label: "10:00 AM", value: "10:00", available: true },
  { label: "10:30 AM", value: "10:30", available: true },
  { label: "11:00 AM", value: "11:00", available: false },
  { label: "11:30 AM", value: "11:30", available: true },
  { label: "12:00 PM", value: "12:00", available: true },
  { label: "12:30 PM", value: "12:30", available: true },
  { label: "01:00 PM", value: "13:00", available: true },
  { label: "01:30 PM", value: "13:30", available: false },
  { label: "02:00 PM", value: "14:00", available: true },
  { label: "02:30 PM", value: "14:30", available: true },
];

export const DetailsTime = () => {
  const [selectedTime, setSelectedTime] = useState(null);

  return (
    <View>
      <View style={styles.header}>
        <ScreenTitle style={{ fontSize: 17 }}>Select Time</ScreenTitle>
        <View style={styles.legend}>
          <View style={[styles.dot, { backgroundColor: color.primaryColor }]} />
          <Text style={styles.legendText}>Available</Text>
          <View style={[styles.dot, { backgroundColor: "#E0E0E0" }]} />
          <Text style={styles.legendText}>Booked</Text>
        </View>
      </View>

      <View style={styles.grid}>
        {TIME_SLOTS.map((slot) => (
          <TimeSlot
            key={slot.value}
            slot={slot}
            isSelected={selectedTime === slot.value}
            onPress={() => slot.available && setSelectedTime(slot.value)}
          />
        ))}
      </View>
    </View>
  );
};

const TimeSlot = ({ slot, isSelected, onPress }) => (
  <TouchableOpacity
    onPress={onPress}
    activeOpacity={slot.available ? 0.7 : 1}
    style={[
      styles.slot,
      isSelected && styles.slotSelected,
      !slot.available && styles.slotUnavailable,
    ]}
  >
    <Text
      style={[
        styles.slotText,
        isSelected && styles.slotTextSelected,
        !slot.available && styles.slotTextUnavailable,
      ]}
    >
      {slot.label}
    </Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  legend: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    fontSize: 11,
    color: "gray",
    marginRight: 6,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  slot: {
    width: "30%",
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: "center",
    backgroundColor: color.primaryLight,
    borderWidth: 1.5,
    borderColor: "transparent",
  },
  slotSelected: {
    backgroundColor: color.primaryColor,
    borderColor: color.primaryColor,
  },
  slotUnavailable: {
    backgroundColor: "#F5F5F5",
  },
  slotText: {
    fontSize: 13,
    fontWeight: "600",
    color: color.primaryColor,
  },
  slotTextSelected: {
    color: color.white,
  },
  slotTextUnavailable: {
    color: "#BDBDBD",
    textDecorationLine: "line-through",
  },
});
