import { Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { LazyImage } from "@/components/LazyImage";
import React from "react";
import { useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import { Feather, Ionicons } from "@expo/vector-icons";
import { DoctorSkeleton } from "./DoctorSkeleton";
import { ScreenTitle } from "@/components/ScreenTitle";
import color from "@/constant/color";

export const Doctor = React.memo(() => {
  const navigation = useNavigation();
  const { data: doctors, loading } = useSelector((state) => state.doctors);

  return (
    <View style={{ marginTop: 25 }}>
      <ScreenTitle style={{ fontSize: 17 }}>Our Doctors</ScreenTitle>

      {loading ? (
        <DoctorSkeleton />
      ) : (
        doctors.slice(0, 5).map((item) => (
          <Pressable
            key={item.id}
            onPress={() => navigation.navigate("Details", { doctor: item })}
            style={styles.card}
          >
            <View style={styles.cardLeft}>
              <LazyImage source={{ uri: item.profilePhoto }} style={styles.avatar} />
              <View>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.position}>{item.position}</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.callButton}>
              <Feather name="phone-call" size={24} color={color.primaryColor} />
            </TouchableOpacity>
          </Pressable>
        ))
      )}

      {!loading && doctors.length >= 5 && (
        <TouchableOpacity
          style={styles.viewAllRow}
          onPress={() => navigation.navigate("DoctorList", { title: "All Doctors" })}
        >
          <Text style={styles.viewAllText}>View All Doctors</Text>
          <Ionicons name="chevron-forward" size={18} color={color.primaryColor} />
        </TouchableOpacity>
      )}

      <View style={{ paddingBottom: 100 }} />
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
    marginTop: 15,
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: color.white,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { height: 0.2, width: 0.2 },
    elevation: 1,
    borderRadius: 20,
  },
  cardLeft: {
    alignItems: "center",
    flexDirection: "row",
    gap: 10,
  },
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 15,
  },
  name: {
    fontWeight: "bold",
    color: color.black,
    fontSize: 15,
    letterSpacing: 0.5,
  },
  position: {
    fontWeight: "400",
    color: "gray",
    fontSize: 14,
    marginTop: 4,
  },
  callButton: {
    padding: 12,
    borderRadius: 15,
    backgroundColor: color.primaryLight,
    height: 50,
    width: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  viewAllRow: {
    marginTop: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: color.white,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { height: 0.2, width: 0.2 },
    elevation: 1,
  },
  viewAllText: {
    color: color.primaryColor,
    fontWeight: "600",
    fontSize: 15,
  },
});
