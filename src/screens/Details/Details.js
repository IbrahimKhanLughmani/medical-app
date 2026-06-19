import {
  View,
  StatusBar,
  ScrollView,
  Platform,
} from "react-native";
import React, { useState } from "react";
import color from "@/constant/color";
import { DetailsProfile, DetailsHeader, DetailsContent } from "./components";
import { Button } from "@/components/Button";
import { AlertModal } from "@/components/AlertModal";

const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const Details = ({ navigation, route }) => {
  const { doctor } = route.params;
  const [selectedDate, setSelectedDate] = useState(null);
  const [alertConfig, setAlertConfig] = useState({ visible: false });

  const showAlert = (type, title, message, buttons) =>
    setAlertConfig({ visible: true, type, title, message, buttons });
  const hideAlert = () => setAlertConfig((prev) => ({ ...prev, visible: false }));

  const bookLabel = selectedDate
    ? `Book for ${MONTHS_SHORT[selectedDate.getMonth()]} ${selectedDate.getDate()}`
    : "Book Appointment";

  return (
    <View style={{ flex: 1, backgroundColor: color.white }}>
      <StatusBar barStyle="light-content" backgroundColor={color.primaryColor} />
      <AlertModal
        visible={alertConfig.visible}
        type={alertConfig.type}
        title={alertConfig.title}
        message={alertConfig.message}
        buttons={alertConfig.buttons}
        onDismiss={hideAlert}
      />

      <View
        style={{
          width: "100%",
          height: Platform.OS === "ios" ? 320 : 280,
          backgroundColor: color.primaryColor,
          paddingHorizontal: 30,
        }}
      >
        <DetailsHeader />
        <DetailsProfile doctor={doctor} />
      </View>

      <View
        style={{
          flex: 1,
          backgroundColor: color.white,
          marginTop: -40,
          borderTopLeftRadius: 35,
          borderTopRightRadius: 35,
          padding: 30,
        }}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          <DetailsContent doctor={doctor} onDateSelect={setSelectedDate} />
          <View style={{ paddingBottom: 200 }} />
        </ScrollView>
      </View>

      <View style={{ position: "absolute", bottom: 30, left: 40, right: 40 }}>
        <Button
          title={bookLabel}
          onPress={() => {
            if (!selectedDate) {
              showAlert("warning", "Select a Date", "Please select a date to book your appointment.");
              return;
            }
            showAlert(
              "success",
              "Appointment Booked!",
              `Your appointment with ${doctor.name} has been booked for ${MONTHS_SHORT[selectedDate.getMonth()]} ${selectedDate.getDate()}.`
            );
          }}
        />
      </View>
    </View>
  );
};

