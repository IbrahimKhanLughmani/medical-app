import React from "react";
import {
  FlatList,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { LazyImage } from "@/components/LazyImage";
import { useSelector } from "react-redux";
import { Ionicons, Feather } from "@expo/vector-icons";
import { DoctorSkeleton } from "@/screens/Home/components/DoctorSkeleton";
import color from "@/constant/color";

export const DoctorList = ({ route, navigation }) => {
  const { category, title } = route.params;
  const { data: doctors, loading } = useSelector((state) => state.doctors);

  const filteredDoctors = category
    ? doctors.filter((d) => d.category === category)
    : doctors;

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("Details", { doctor: item })}
      activeOpacity={0.85}
    >
      <View style={styles.cardLeft}>
        <LazyImage source={{ uri: item.profilePhoto }} style={styles.avatar} />
        <View>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.position}>{item.position}</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.callButton}>
        <Feather name="phone-call" size={22} color={color.primaryColor} />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>No doctors found</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Ionicons name="chevron-back" size={26} color={color.primaryColor} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{title}</Text>
        {/* Spacer to keep title centered */}
        <View style={styles.headerSpacer} />
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {loading ? (
        <View style={{ paddingHorizontal: 20, paddingTop: 16 }}>
          <DoctorSkeleton />
        </View>
      ) : (
        <FlatList
          data={filteredDoctors}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
          ListEmptyComponent={renderEmpty}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: color.white,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  backButton: {
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
    color: color.black,
  },
  headerSpacer: {
    width: 26,
  },
  divider: {
    height: 1,
    backgroundColor: "#F0F0F0",
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 40,
  },
  card: {
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
    marginBottom: 15,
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
    fontSize: 16,
    letterSpacing: 0.5,
  },
  position: {
    fontWeight: "400",
    color: "gray",
    fontSize: 13,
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
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 60,
  },
  emptyText: {
    fontSize: 16,
    color: "gray",
  },
});
