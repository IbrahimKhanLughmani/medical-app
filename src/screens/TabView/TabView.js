import React, { useState } from "react";
import { View, StatusBar, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native";
import { Home, Profile, Appointments, Messages, Notifications } from "@/screens";
import { TabBar } from "./components";
import color from "@/constant/color";

export const TabView = () => {
  const [activeTab, setActiveTab] = useState("Home");

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={color.white} />

      {activeTab === "Home" && <Home />}
      {activeTab === "Calendar" && <Appointments />}
      {activeTab === "Messages" && <Messages />}
      {activeTab === "Notifications" && <Notifications />}
      {activeTab === "Profile" && <Profile />}

      <View style={styles.tabBarWrapper}>
        <TabBar activeTab={activeTab} onTabChange={setActiveTab} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.white,
  },
  tabBarWrapper: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
});
