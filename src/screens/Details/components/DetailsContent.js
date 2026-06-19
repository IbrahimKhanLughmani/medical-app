import { StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import color from "@/constant/color";
import { DetailsTime } from "./DetailsTime";
import { WeekCalendar } from "@/components/WeekCalendar";
import { ScreenTitle } from "@/components/ScreenTitle";

export const DetailsContent = ({ doctor, onDateSelect }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    onDateSelect?.(date);
  };

  return (
    <View>
      <ScreenTitle style={{ fontSize: 17 }}>About Doctor</ScreenTitle>
      <View style={{ marginTop: 18 }}>
        <Text style={styles.about}>
          {doctor?.about ?? "No information available."}{" "}
          <Text style={{ color: color.secondaryColor, fontWeight: "700" }}>
            Read More
          </Text>
        </Text>
      </View>

      <View style={{ marginTop: 25 }}>
        <ScreenTitle style={{ fontSize: 17 }}>Select Date</ScreenTitle>
        <View style={{ marginTop: 16 }}>
          <WeekCalendar selectedDate={selectedDate} onSelectDate={handleDateSelect} />
        </View>
      </View>

      <View style={{ marginTop: 25 }}>
        <DetailsTime />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  about: {
    color: "gray",
    fontSize: 14,
    lineHeight: 22,
    fontWeight: "400",
  },
});
