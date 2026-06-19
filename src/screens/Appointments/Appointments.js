import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from "react-native";
import { LazyImage } from "@/components/LazyImage";
import { WeekCalendar } from "@/components/WeekCalendar";
import { ScreenTitle } from "@/components/ScreenTitle";
import { Ionicons } from "@expo/vector-icons";
import { useDispatch, useSelector } from "react-redux";
import { fetchAppointments } from "@/store/slices";
import { AppointmentsSkeleton } from "./AppointmentsSkeleton";
import color from "@/constant/color";

const toDateString = (d) => {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export const Appointments = () => {
  const dispatch = useDispatch();
  const [selectedDate, setSelectedDate] = useState(new Date());

  const { data: appointments, loading } = useSelector((state) => state.appointments);
  const { data: doctors } = useSelector((state) => state.doctors);

  useEffect(() => {
    if (appointments.length === 0) dispatch(fetchAppointments());
  }, []);

  const getDoctor = (id) => doctors.find((d) => d.id === id);

  const selectedDateStr = toDateString(selectedDate);
  const appointmentDates = new Set(appointments.map((a) => a.date));
  const filtered = appointments.filter((a) => a.date === selectedDateStr);
  const upcoming = filtered.filter((a) => a.status === "upcoming");
  const completed = filtered.filter((a) => a.status === "completed");

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      scrollEventThrottle={16}
    >
      {/* Header */}
      <View style={styles.header}>
        <ScreenTitle>My Appointments</ScreenTitle>
        <TouchableOpacity style={styles.addButton}>
          <Ionicons name="add" size={22} color={color.white} />
        </TouchableOpacity>
      </View>

      <WeekCalendar
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
        markedDates={appointmentDates}
      />

      {loading ? (
        <AppointmentsSkeleton />
      ) : (
        <>
          <ScreenTitle style={styles.sectionTitle}>Upcoming</ScreenTitle>
          {upcoming.length === 0 ? (
            <EmptyState message="No upcoming appointments" />
          ) : (
            upcoming.map((appt) => (
              <AppointmentCard key={appt.id} appt={appt} doctor={getDoctor(appt.doctorId)} />
            ))
          )}

          <ScreenTitle style={styles.sectionTitle}>Completed</ScreenTitle>
          {completed.length === 0 ? (
            <EmptyState message="No completed appointments" />
          ) : (
            completed.map((appt) => (
              <AppointmentCard key={appt.id} appt={appt} doctor={getDoctor(appt.doctorId)} completed />
            ))
          )}
        </>
      )}
    </ScrollView>
  );
};

const AppointmentCard = ({ appt, doctor, completed }) => (
  <View style={[styles.card, completed && styles.cardCompleted]}>
    <View style={styles.cardLeft}>
      {doctor?.profilePhoto ? (
        <LazyImage source={{ uri: doctor.profilePhoto }} style={styles.avatar} />
      ) : (
        <View style={[styles.avatar, styles.avatarPlaceholder]}>
          <Ionicons name="person" size={22} color={color.primaryColor} />
        </View>
      )}
      <View>
        <Text style={styles.doctorName}>{doctor?.name ?? "Doctor"}</Text>
        <Text style={styles.apptType}>{appt.type}</Text>
        <View style={styles.timeRow}>
          <Ionicons name="time-outline" size={13} color="gray" />
          <Text style={styles.timeText}>{appt.time}</Text>
        </View>
      </View>
    </View>
    <View style={[styles.statusBadge, completed ? styles.badgeCompleted : styles.badgeUpcoming]}>
      <Text style={[styles.statusText, completed ? styles.statusCompleted : styles.statusUpcoming]}>
        {completed ? "Done" : "Upcoming"}
      </Text>
    </View>
  </View>
);

const EmptyState = ({ message }) => (
  <View style={styles.emptyState}>
    <Text style={styles.emptyText}>{message}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.white,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: Platform.OS === "ios" ? 10 : 30,
    paddingBottom: 110,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  addButton: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: color.primaryColor,
    alignItems: "center",
    justifyContent: "center",
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: color.black,
    marginTop: 24,
    marginBottom: 14,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: color.white,
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
  },
  cardCompleted: {
    opacity: 0.65,
  },
  cardLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 14,
  },
  avatarPlaceholder: {
    backgroundColor: color.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },
  doctorName: {
    fontSize: 15,
    fontWeight: "700",
    color: color.black,
  },
  apptType: {
    fontSize: 13,
    color: "gray",
    marginTop: 2,
  },
  timeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 4,
  },
  timeText: {
    fontSize: 12,
    color: "gray",
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeUpcoming: {
    backgroundColor: color.primaryLight,
  },
  badgeCompleted: {
    backgroundColor: "#F0F0F0",
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
  },
  statusUpcoming: {
    color: color.primaryColor,
  },
  statusCompleted: {
    color: "gray",
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 20,
    marginBottom: 14,
  },
  emptyText: {
    color: "gray",
    fontSize: 14,
  },
});
