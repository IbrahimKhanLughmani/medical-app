import React from "react";
import {
  FlatList,
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { useSelector } from "react-redux";
import { Ionicons } from "@expo/vector-icons";
import { CategorySkeleton } from "@/screens/Home/components/CategorySkeleton";
import color from "@/constant/color";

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
    paddingTop: 20,
    paddingBottom: 40,
  },
  row: {
    justifyContent: "space-between",
    marginBottom: 24,
  },
  card: {
    alignItems: "center",
    width: "30%",
  },
  iconWrapper: {
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { height: 0.2, width: 0.2 },
    elevation: 1,
    borderRadius: 20,
    backgroundColor: color.white,
    height: 70,
    width: 70,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    width: 38,
    height: 38,
  },
  name: {
    fontSize: 11,
    color: "gray",
    marginTop: 6,
    textAlign: "center",
  },
});

export const CategoryList = ({ navigation }) => {
  const { data: categories, loading } = useSelector((state) => state.categories);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate("DoctorList", {
          category: item.name,
          title: item.name,
        })
      }
      activeOpacity={0.85}
    >
      <View style={styles.iconWrapper}>
        <Image source={item.image} style={styles.icon} resizeMode="contain" />
      </View>
      <Text style={styles.name} numberOfLines={1}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Ionicons name="chevron-back" size={26} color={color.primaryColor} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>All Categories</Text>
        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.divider} />

      {loading ? (
        <View style={{ paddingHorizontal: 20, paddingTop: 16 }}>
          <CategorySkeleton />
        </View>
      ) : (
        <FlatList
          data={categories}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
          numColumns={3}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
};
