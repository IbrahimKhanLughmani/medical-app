import React, { useEffect, useRef } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import color from "../constant/color";

const TYPE_CONFIG = {
  info: {
    icon: "information-circle",
    iconColor: color.primaryColor,
    iconBg: color.primaryLight,
  },
  success: {
    icon: "checkmark-circle",
    iconColor: "#2e7d32",
    iconBg: "#e8f5e9",
  },
  error: {
    icon: "close-circle",
    iconColor: "#e53935",
    iconBg: "#fdecea",
  },
  warning: {
    icon: "warning",
    iconColor: "#FF9B55",
    iconBg: "#fff3e0",
  },
  confirm: {
    icon: "help-circle",
    iconColor: color.primaryColor,
    iconBg: color.primaryLight,
  },
};

/**
 * @param {boolean} visible
 * @param {"info"|"success"|"error"|"warning"|"confirm"} type
 * @param {string} title
 * @param {string} message
 * @param {Array<{text: string, onPress?: ()=>void, variant?: "primary"|"outline"|"destructive"}>} buttons
 * @param {()=>void} onDismiss  - called when backdrop or a button is tapped
 */
export const AlertModal = ({
  visible,
  type = "info",
  title,
  message,
  buttons = [{ text: "OK" }],
  onDismiss,
}) => {
  const scale = useRef(new Animated.Value(0.85)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(scale, {
          toValue: 1,
          useNativeDriver: true,
          tension: 120,
          friction: 8,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 180,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      scale.setValue(0.85);
      opacity.setValue(0);
    }
  }, [visible]);

  const { icon, iconColor, iconBg } = TYPE_CONFIG[type] ?? TYPE_CONFIG.info;

  const handleButtonPress = (btn) => {
    onDismiss?.();
    btn.onPress?.();
  };

  return (
    <Modal
      transparent
      visible={visible}
      animationType="none"
      statusBarTranslucent
      onRequestClose={onDismiss}
    >
      {/* Backdrop — tapping it dismisses */}
      <TouchableOpacity
        style={styles.backdrop}
        activeOpacity={1}
        onPress={onDismiss}
      >
        {/* Card — inner touch swallows event so backdrop doesn't fire */}
        <TouchableOpacity activeOpacity={1} onPress={() => {}}>
          <Animated.View
            style={[styles.card, { opacity, transform: [{ scale }] }]}
          >
            {/* Icon */}
            <View style={[styles.iconCircle, { backgroundColor: iconBg }]}>
              <Ionicons name={icon} size={38} color={iconColor} />
            </View>

            {/* Title */}
            <Text style={styles.title}>{title}</Text>

            {/* Message */}
            {!!message && <Text style={styles.message}>{message}</Text>}

            {/* Buttons */}
            <View
              style={[
                styles.buttonRow,
                buttons.length === 1 && styles.buttonRowSingle,
              ]}
            >
              {buttons.map((btn, idx) => {
                const variant = btn.variant ?? (idx === buttons.length - 1 ? "primary" : "outline");
                return (
                  <TouchableOpacity
                    key={idx}
                    style={[
                      styles.btn,
                      styles.btnFlex,
                      variant === "primary" && styles.btnPrimary,
                      variant === "outline" && styles.btnOutline,
                      variant === "destructive" && styles.btnDestructive,
                    ]}
                    onPress={() => handleButtonPress(btn)}
                    activeOpacity={0.8}
                  >
                    <Text
                      style={[
                        styles.btnText,
                        variant === "primary" && styles.btnTextPrimary,
                        variant === "outline" && styles.btnTextOutline,
                        variant === "destructive" && styles.btnTextDestructive,
                      ]}
                    >
                      {btn.text}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </Animated.View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
  },
  card: {
    backgroundColor: color.white,
    borderRadius: 24,
    paddingHorizontal: 28,
    paddingVertical: 32,
    alignItems: "center",
    width: "100%",
    maxWidth: 340,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 10,
  },
  iconCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },
  title: {
    fontSize: 19,
    fontWeight: "700",
    color: color.black,
    textAlign: "center",
    marginBottom: 8,
  },
  message: {
    fontSize: 14,
    color: "#777",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 4,
  },
  buttonRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 24,
    width: "100%",
  },
  buttonRowSingle: {
    justifyContent: "center",
  },
  btnFlex: {
    flex: 1,
  },
  btn: {
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
  },
  btnPrimary: {
    backgroundColor: color.primaryColor,
    shadowColor: color.primaryColor,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 8,
    elevation: 4,
  },
  btnOutline: {
    backgroundColor: color.primaryLight,
    borderWidth: 1.5,
    borderColor: color.primaryColor,
  },
  btnDestructive: {
    backgroundColor: "#fdecea",
    borderWidth: 1.5,
    borderColor: "#e53935",
  },
  btnText: {
    fontSize: 15,
    fontWeight: "600",
  },
  btnTextPrimary: {
    color: color.white,
  },
  btnTextOutline: {
    color: color.primaryColor,
  },
  btnTextDestructive: {
    color: "#e53935",
  },
});
