import React, { useEffect } from "react";
import { ScrollView, StyleSheet, Platform } from "react-native";
import { useDispatch } from "react-redux";
import { fetchUser } from "@/store/slices";
import color from "@/constant/color";
import { ProfileAvatar, ProfileStats, ProfileMenu, ProfileLogout } from "./components";

export const Profile = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchUser());
  }, [dispatch]);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <ProfileAvatar />
      <ProfileStats />
      <ProfileMenu />
      <ProfileLogout />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.primaryLight,
  },
  content: {
    paddingBottom: 100,
    paddingTop: Platform.OS === "ios" ? 10 : 30,
  },
});
