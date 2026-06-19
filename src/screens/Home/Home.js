import { Platform, ScrollView, StyleSheet } from "react-native";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Header, Search, HeadLine, Category, Doctor } from "./components";
import { fetchDoctors, fetchCategories } from "@/store/slices";
import { ScreenTitle } from "@/components/ScreenTitle";

export const Home = () => {
  const dispatch = useDispatch();
  const { data: doctors } = useSelector((state) => state.doctors);
  const { data: categories } = useSelector((state) => state.categories);

  useEffect(() => {
    if (doctors.length === 0) dispatch(fetchDoctors());
    if (categories.length === 0) dispatch(fetchCategories());
  }, []);

  return (
    <ScrollView
      style={{
        paddingHorizontal: 20,
        paddingTop: 10,
        marginTop: Platform.OS === "ios" ? 0 : 30,
      }}
      showsVerticalScrollIndicator={false}
      scrollEventThrottle={16}
      removeClippedSubviews={true}
      overScrollMode="never"
    >
      <Header />
      <ScreenTitle style={{ marginTop: 20 }}>Find Your Doctor</ScreenTitle>
      <Search />
      <HeadLine />
      <Category />
      <Doctor />
    </ScrollView>
  );
};

const styles = StyleSheet.create({});
