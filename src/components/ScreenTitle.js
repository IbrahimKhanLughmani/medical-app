import React from "react";
import { Text, StyleSheet } from "react-native";
import color from "@/constant/color";

export const ScreenTitle = ({ children, style }) => (
  <Text style={[styles.title, style]}>{children}</Text>
);

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: color.black,
  },
});
