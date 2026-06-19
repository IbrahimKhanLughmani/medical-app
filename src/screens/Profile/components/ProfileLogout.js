import React, { useState } from "react";
import { StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "@/context/AuthContext";
import { AlertModal } from "@/components/AlertModal";
import { Button } from "@/components/Button";

export const ProfileLogout = () => {
  const { logout } = useAuth();
  const [alertVisible, setAlertVisible] = useState(false);

  return (
    <>
      <AlertModal
        visible={alertVisible}
        type="confirm"
        title="Log Out"
        message="Are you sure you want to log out?"
        buttons={[
          { text: "Cancel", variant: "outline" },
          { text: "Log Out", variant: "destructive", onPress: logout },
        ]}
        onDismiss={() => setAlertVisible(false)}
      />

      <Button
        variant="destructive"
        title="Log Out"
        leftIcon={<Ionicons name="log-out-outline" size={20} color="#e57373" />}
        onPress={() => setAlertVisible(true)}
        style={styles.button}
      />
    </>
  );
};

const styles = StyleSheet.create({
  button: {
    marginHorizontal: 20,
  },
});
