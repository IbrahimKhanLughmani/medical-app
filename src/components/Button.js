import React from "react";
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
  View,
} from "react-native";
import color from "../constant/color";

/**
 * @param {"primary"|"outline"|"destructive"} variant
 * @param {boolean} loading
 * @param {boolean} disabled
 * @param {React.ReactNode} leftIcon
 * @param {string} title
 * @param {Function} onPress
 * @param {object} style  - container overrides
 * @param {object} textStyle - text overrides
 */
export const Button = ({
  title,
  onPress,
  variant = "primary",
  loading = false,
  disabled = false,
  leftIcon,
  style,
  textStyle,
  activeOpacity,
}) => {
  const variantStyle = styles[variant] ?? styles.primary;
  const variantLabelStyle = styles[`label_${variant}`] ?? styles.label_primary;
  const indicatorColor =
    variant === "outline" ? color.primaryColor : "#fff";

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={activeOpacity ?? 0.82}
      style={[styles.base, variantStyle, (disabled || loading) && styles.disabled, style]}
    >
      {loading ? (
        <ActivityIndicator color={indicatorColor} />
      ) : (
        <View style={styles.inner}>
          {leftIcon && <View style={styles.icon}>{leftIcon}</View>}
          <Text style={[styles.label, variantLabelStyle, textStyle]}>{title}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    height: 52,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  primary: {
    backgroundColor: color.primaryColor,
    shadowColor: color.primaryColor,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  outline: {
    backgroundColor: color.primaryLight,
    borderWidth: 1.5,
    borderColor: color.primaryColor,
  },
  destructive: {
    backgroundColor: "#fdecea",
    borderWidth: 1.5,
    borderColor: "#ef9a9a",
  },
  disabled: {
    opacity: 0.7,
  },
  inner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  icon: {
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  label_primary: {
    color: color.white,
  },
  label_outline: {
    fontSize: 15,
    fontWeight: "600",
    color: color.primaryColor,
  },
  label_destructive: {
    fontSize: 15,
    fontWeight: "600",
    color: "#e57373",
  },
});
