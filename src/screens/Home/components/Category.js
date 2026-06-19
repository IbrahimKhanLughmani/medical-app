import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import { CategorySkeleton } from "./CategorySkeleton";
import { ScreenTitle } from "@/components/ScreenTitle";
import color from "@/constant/color";

export const Category = () => {
  const navigation = useNavigation();
  const { data: categories, loading } = useSelector((state) => state.categories);

  const rows = [categories.slice(0, 4), categories.slice(4)];

  return (
    <View style={{ marginTop: 25 }}>
      <ScreenTitle style={{ fontSize: 17 }}>Medical Specialist</ScreenTitle>

      {loading ? (
        <CategorySkeleton />
      ) : (
        <>
          {rows.map((row, rowIndex) => (
            <View key={rowIndex} style={styles.row}>
              {row.map((item) => (
                <CategoryButton
                  key={item.id}
                  item={item}
                  onPress={() =>
                    navigation.navigate("DoctorList", {
                      category: item.name,
                      title: item.name,
                    })
                  }
                />
              ))}
              {rowIndex === rows.length - 1 && categories.length >= 5 && (
                <SeeAllButton
                  onPress={() => navigation.navigate("CategoryList")}
                />
              )}
            </View>
          ))}
        </>
      )}
    </View>
  );
};

const CategoryButton = ({ item, onPress }) => (
  <TouchableOpacity style={styles.itemWrapper} onPress={onPress}>
    <View style={styles.button}>
      <Image source={item.image} style={styles.icon} resizeMode="contain" />
    </View>
    <Text style={styles.categoryName} numberOfLines={1}>
      {item.name}
    </Text>
  </TouchableOpacity>
);

const SeeAllButton = ({ onPress }) => (
  <TouchableOpacity style={styles.itemWrapper} onPress={onPress}>
    <View style={styles.seeAll}>
      <Text style={{ color: color.white, fontSize: 14 }}>See all</Text>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  row: {
    alignItems: "center",
    justifyContent: "space-around",
    flexDirection: "row",
    gap: 25,
    marginTop: 18,
  },
  itemWrapper: {
    alignItems: "center",
    flexDirection: "column",
  },
  button: {
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { height: 0.2, width: 0.2 },
    elevation: 1,
    borderRadius: 20,
    backgroundColor: color.white,
    height: 65,
    width: 65,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    width: 35,
    height: 35,
  },
  seeAll: {
    borderRadius: 20,
    backgroundColor: color.secondaryColor,
    height: 65,
    width: 65,
    alignItems: "center",
    justifyContent: "center",
  },
  categoryName: {
    fontSize: 10,
    color: "gray",
    marginTop: 4,
    textAlign: "center",
  },
});
