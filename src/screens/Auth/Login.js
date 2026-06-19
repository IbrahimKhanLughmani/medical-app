import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import * as LocalAuthentication from "expo-local-authentication";
import { useAuth } from "../../context/AuthContext";
import color from "../../constant/color";
import { Button } from "../../components/Button";
import { AlertModal } from "../../components/AlertModal";

const DEMO_USERNAME = process.env.EXPO_PUBLIC_DEMO_USERNAME;
const DEMO_PASSWORD = process.env.EXPO_PUBLIC_DEMO_PASSWORD;

export const Login = () => {
  const { login } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [biometricAvailable, setBiometricAvailable] = useState(false);
  const [biometricType, setBiometricType] = useState(null); // "fingerprint" | "faceid"
  const [alertConfig, setAlertConfig] = useState({ visible: false });

  const showAlert = (type, title, message, buttons) =>
    setAlertConfig({ visible: true, type, title, message, buttons });
  const hideAlert = () => setAlertConfig((prev) => ({ ...prev, visible: false }));

  useEffect(() => {
    checkBiometrics();
  }, []);

  const checkBiometrics = async () => {
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    const isEnrolled = await LocalAuthentication.isEnrolledAsync();

    if (hasHardware && isEnrolled) {
      const types = await LocalAuthentication.supportedAuthenticationTypesAsync();
      // AuthenticationType.FACIAL_RECOGNITION = 2, FINGERPRINT = 1
      const hasFace = types.includes(
        LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION
      );
      setBiometricType(hasFace ? "faceid" : "fingerprint");
      setBiometricAvailable(true);
    }
  };

  const handleLogin = () => {
    if (!username.trim() || !password.trim()) {
      showAlert("warning", "Missing Fields", "Please enter both username and password.");
      return;
    }

    setLoading(true);
    // Simulate async auth — replace with real API call
    setTimeout(() => {
      setLoading(false);
      if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
        login();
      } else {
        showAlert("error", "Login Failed", "Invalid username or password.");
      }
    }, 800);
  };

  const handleBiometricLogin = async () => {
    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: "Login to MedApp",
        fallbackLabel: "Use password",
        cancelLabel: "Cancel",
        disableDeviceFallback: false,
      });

      if (result.success) {
        login();
      } else if (result.error !== "user_cancel" && result.error !== "system_cancel") {
        showAlert(
          "error",
          "Authentication Failed",
          "Biometric authentication was unsuccessful. Please try again or use your password."
        );
      }
    } catch {
      showAlert("error", "Error", "Biometric authentication is not available.");
    }
  };

  const biometricIcon =
    biometricType === "faceid" ? (
      <MaterialCommunityIcons name="face-recognition" size={28} color={color.primaryColor} />
    ) : (
      <Ionicons name="finger-print" size={28} color={color.primaryColor} />
    );

  const biometricLabel =
    biometricType === "faceid" ? "Face ID" : "Fingerprint";

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <AlertModal
        visible={alertConfig.visible}
        type={alertConfig.type}
        title={alertConfig.title}
        message={alertConfig.message}
        buttons={alertConfig.buttons}
        onDismiss={hideAlert}
      />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoCircle}>
            <Ionicons name="medical" size={40} color={color.white} />
          </View>
          <Text style={styles.appName}>MedApp</Text>
          <Text style={styles.tagline}>Your health, simplified</Text>
        </View>

        {/* Card */}
        <View style={styles.card}>
          <Text style={styles.welcomeText}>Welcome back</Text>
          <Text style={styles.subText}>Sign in to continue</Text>

          {/* Username */}
          <View style={styles.inputWrapper}>
            <Ionicons
              name="person-outline"
              size={20}
              color={color.primaryColor}
              style={styles.inputIcon}
            />
            <TextInput
              style={styles.input}
              placeholder="Username"
              placeholderTextColor="#aaa"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="next"
            />
          </View>

          {/* Password */}
          <View style={styles.inputWrapper}>
            <Ionicons
              name="lock-closed-outline"
              size={20}
              color={color.primaryColor}
              style={styles.inputIcon}
            />
            <TextInput
              style={[styles.input, { flex: 1 }]}
              placeholder="Password"
              placeholderTextColor="#aaa"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              returnKeyType="done"
              onSubmitEditing={handleLogin}
            />
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.eyeButton}
            >
              <Ionicons
                name={showPassword ? "eye-outline" : "eye-off-outline"}
                size={20}
                color="#aaa"
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.forgotButton}>
            <Text style={styles.forgotText}>Forgot password?</Text>
          </TouchableOpacity>

          {/* Login Button */}
          <Button
            title="Sign In"
            onPress={handleLogin}
            loading={loading}
            disabled={loading}
          />

          {/* Biometric */}
          {biometricAvailable && (
            <>
              <View style={styles.dividerRow}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>or</Text>
                <View style={styles.dividerLine} />
              </View>

              <Button
                variant="outline"
                title={`Continue with ${biometricLabel}`}
                onPress={handleBiometricLogin}
                leftIcon={biometricIcon}
              />
            </>
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.primaryLight,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  header: {
    alignItems: "center",
    marginBottom: 36,
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: color.primaryColor,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    shadowColor: color.primaryColor,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 8,
  },
  appName: {
    fontSize: 28,
    fontWeight: "700",
    color: color.primaryColor,
    letterSpacing: 0.5,
  },
  tagline: {
    fontSize: 14,
    color: "#888",
    marginTop: 4,
  },
  card: {
    backgroundColor: color.white,
    borderRadius: 24,
    padding: 28,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 6,
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: "700",
    color: color.black,
    marginBottom: 4,
  },
  subText: {
    fontSize: 14,
    color: "#888",
    marginBottom: 24,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: color.primaryLight,
    borderRadius: 14,
    paddingHorizontal: 14,
    marginBottom: 14,
    height: 52,
    borderWidth: 1,
    borderColor: color.primaryLighter,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: color.black,
  },
  eyeButton: {
    padding: 4,
  },
  forgotButton: {
    alignSelf: "flex-end",
    marginBottom: 22,
  },
  forgotText: {
    fontSize: 13,
    color: color.primaryColor,
    fontWeight: "500",
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 22,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: color.primaryLighter,
  },
  dividerText: {
    marginHorizontal: 12,
    fontSize: 13,
    color: "#aaa",
  },
});