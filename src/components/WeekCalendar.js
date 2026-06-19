import React, { useMemo, useRef, useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import color from "@/constant/color";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const WEEKS_BEFORE = 4;
const WEEKS_AFTER = 8;
const TOTAL_WEEKS = WEEKS_BEFORE + 1 + WEEKS_AFTER;

function buildWeek(anchor) {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(anchor);
    d.setDate(anchor.getDate() - anchor.getDay() + i);
    d.setHours(0, 0, 0, 0);
    return d;
  });
}

const toDayKey = (d) => {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export const WeekCalendar = ({ selectedDate, onSelectDate, markedDates }) => {
  const todayBase = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const ALL_WEEKS = useMemo(() => {
    return Array.from({ length: TOTAL_WEEKS }, (_, i) => {
      const anchor = new Date(todayBase);
      anchor.setDate(anchor.getDate() + (i - WEEKS_BEFORE) * 7);
      return buildWeek(anchor);
    });
  }, [todayBase]);

  const scrollRef = useRef(null);
  const widthRef = useRef(0);
  const [containerWidth, setContainerWidth] = useState(0);
  const [visibleIndex, setVisibleIndex] = useState(WEEKS_BEFORE);

  const midDay = ALL_WEEKS[visibleIndex][3];

  const isToday = (d) => d.toDateString() === todayBase.toDateString();
  const isSelected = (d) =>
    selectedDate && d.toDateString() === new Date(selectedDate).toDateString();
  const isMarked = (d) => markedDates?.has(toDayKey(d)) ?? false;

  const handleLayout = (e) => {
    const width = e.nativeEvent.layout.width;
    if (width > 0 && widthRef.current === 0) {
      widthRef.current = width;
      setContainerWidth(width);
    }
  };

  // onContentSizeChange fires from the native side after children are laid out,
  // which is the earliest safe moment to scroll to the current week.
  const handleContentSizeChange = () => {
    if (widthRef.current > 0 && scrollRef.current) {
      scrollRef.current.scrollTo({ x: WEEKS_BEFORE * widthRef.current, animated: false });
    }
  };

  const handleMomentumScrollEnd = (e) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / containerWidth);
    setVisibleIndex(index);
  };

  return (
    <View>
      <Text style={styles.monthLabel}>
        {MONTHS[midDay.getMonth()]} {midDay.getFullYear()}
      </Text>

      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onLayout={handleLayout}
        onContentSizeChange={handleContentSizeChange}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        scrollEventThrottle={16}
        decelerationRate="fast"
      >
        {ALL_WEEKS.map((week, weekIndex) => (
          <View
            key={weekIndex}
            style={[styles.weekStrip, { width: containerWidth }]}
          >
            {week.map((d, i) => {
              const selected = isSelected(d);
              const today = isToday(d);
              const marked = isMarked(d);

              return (
                <TouchableOpacity
                  key={i}
                  style={[styles.dayCell, selected && styles.dayCellActive]}
                  onPress={() => onSelectDate(d)}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.dayName, selected && styles.dayTextActive]}>
                    {DAYS[d.getDay()]}
                  </Text>
                  <Text
                    style={[
                      styles.dayNum,
                      today && styles.dayNumToday,
                      selected && styles.dayTextActive,
                    ]}
                  >
                    {d.getDate()}
                  </Text>
                  <View style={styles.dotSlot}>
                    {(today || marked) && (
                      <View
                        style={[
                          styles.todayDot,
                          marked && !today && styles.markedDot,
                          selected && styles.todayDotActive,
                        ]}
                      />
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  monthLabel: {
    fontSize: 14,
    color: "gray",
    fontWeight: "500",
    marginBottom: 12,
  },
  weekStrip: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  dayCell: {
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 14,
    minWidth: 38,
  },
  dayCellActive: {
    backgroundColor: color.primaryColor,
  },
  dayName: {
    fontSize: 11,
    color: "gray",
    marginBottom: 4,
  },
  dayNum: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
  },
  dayNumToday: {
    color: color.secondaryColor,
    fontWeight: "700",
  },
  dayTextActive: {
    color: color.white,
  },
  dotSlot: {
    height: 7,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 3,
  },
  todayDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: color.secondaryColor,
  },
  todayDotActive: {
    backgroundColor: color.white,
  },
  markedDot: {
    backgroundColor: color.primaryColor,
  },
});
