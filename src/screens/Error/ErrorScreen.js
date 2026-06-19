import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import color from "@/constant/color";

export const ErrorScreen = ({ error, onReset, navigation }) => {
  const insets = useSafeAreaInsets();

  const handleGoHome = () => {
    if (onReset) {
      onReset();
    } else {
      navigation?.reset({ index: 0, routes: [{ name: "TabView" }] });
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <View style={styles.iconWrapper}>
        <Ionicons name="alert-circle-outline" size={72} color={color.primaryColor} />
      </View>

      <Text style={styles.title}>Something went wrong</Text>
      <Text style={styles.subtitle}>
        An unexpected error occurred. Please try again or return to the home screen.
      </Text>

      {error?.message ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText} numberOfLines={3}>
            {error.message}
          </Text>
        </View>
      ) : null}

      <View style={styles.actions}>
        <TouchableOpacity style={styles.primaryButton} onPress={handleGoHome} activeOpacity={0.8}>
          <Text style={styles.primaryButtonText}>Go to Home</Text>
        </TouchableOpacity>

        {onReset && (
          <TouchableOpacity style={styles.secondaryButton} onPress={onReset} activeOpacity={0.8}>
            <Text style={styles.secondaryButtonText}>Try Again</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.white,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
  },
  iconWrapper: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: color.primaryLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 28,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: color.black,
    marginBottom: 12,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "gray",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 20,
  },
  errorBox: {
    backgroundColor: "#FFF3F3",
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    width: "100%",
    marginBottom: 32,
    borderLeftWidth: 3,
    borderLeftColor: "#FF4D4D",
  },
  errorText: {
    fontSize: 12,
    color: "#CC0000",
    fontFamily: Platform.OS === "ios" ? "Courier New" : "monospace",
  },
  actions: {
    width: "100%",
    gap: 12,
  },
  primaryButton: {
    backgroundColor: color.primaryColor,
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: "center",
  },
  primaryButtonText: {
    color: color.white,
    fontSize: 15,
    fontWeight: "700",
  },
  secondaryButton: {
    backgroundColor: color.primaryLight,
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: "center",
  },
  secondaryButtonText: {
    color: color.primaryColor,
    fontSize: 15,
    fontWeight: "600",
  },
});
