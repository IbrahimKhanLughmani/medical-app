import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { LazyImage } from "@/components/LazyImage";
import color from "@/constant/color";

export const HeadLine = React.memo(() => {
  const { data: doctors } = useSelector((state) => state.doctors);
  const total = doctors ? doctors.length : 0;
  const [displayCount, setDisplayCount] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    if (total === 0) {
      setDisplayCount(0);
      return;
    }

    let current = 0;
    const step = () => {
      current += 1;
      setDisplayCount(current);
      if (current < total) {
        rafRef.current = setTimeout(step, 50);
      }
    };
    rafRef.current = setTimeout(step, 50);

    return () => clearTimeout(rafRef.current);
  }, [total]);

  return (
    <View
      style={{
        marginTop: 25,
        backgroundColor: color.primaryColor,
        padding: 20,
        borderRadius: 30,
      }}
    >
      <Text style={styles.title}>Book appointment with</Text>
      <Text style={styles.title}>expert surgeon</Text>

      <View style={{ flexDirection: "row", marginTop: 12 }}>
        <LazyImage
          source={{
            uri: "https://www.shutterstock.com/image-photo/healthcare-medical-staff-concept-portrait-600nw-2281024823.jpg",
          }}
          style={{
            width: 30,
            height: 30,
            borderRadius: 15,
            borderWidth: 2,
            borderColor: color.white,
          }}
        />

        <DoctorImage uri="https://t3.ftcdn.net/jpg/02/60/04/08/360_F_260040863_fYxB1SnrzgJ9AOkcT0hoe7IEFtsPiHAD.jpg" />

        <DoctorImage uri="https://img.freepik.com/free-photo/woman-doctor-wearing-lab-coat-with-stethoscope-isolated_1303-29791.jpg" />

        <DoctorImage uri="https://www.shutterstock.com/image-photo/young-asian-female-doctor-standing-600nw-2138546201.jpg" />
      </View>
      <View
        style={{
          flexDirection: "row",
          marginTop: 12,
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <TouchableOpacity
          style={{
            paddingVertical: 5,
            paddingHorizontal: 12,
            backgroundColor: color.primaryColor,
            borderRadius: 20,
          }}
        >
          <Text style={{ ...styles.title, fontSize: 14 }}>
            {displayCount} Doctors
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            paddingVertical: 10,
            paddingHorizontal: 14,
            backgroundColor: color.white,
            borderRadius: 15,
          }}
        >
          <Text
            style={{ ...styles.title, fontSize: 14, color: color.primaryColor }}
          >
            Book Now
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
});

export default HeadLine;

const styles = StyleSheet.create({
  title: {
    color: color.white,
    fontSize: 18,
    fontWeight: "700",
  },
});

const DoctorImage = ({ uri }) => (
  <LazyImage
    source={{ uri }}
    style={{
      width: 30,
      height: 30,
      borderRadius: 15,
      marginLeft: -10,
    }}
  />
);
