import { StyleSheet, Text, View } from "react-native";
import { LazyImage } from "@/components/LazyImage";
import React from "react";
import { AntDesign } from "@expo/vector-icons";
import color from "@/constant/color";

export const DetailsProfile = ({ doctor }) => {
  return (
    <View
      style={{
        display: "flex",
        justifyContent: "flex-start",
        alignContent: "center",
        gap: 20,
        flexDirection: "row",
        marginTop: 30,
      }}
    >
      <View
        style={{
          justifyContent: "center",
          alignContent: "center",
          flexDirection: "column",
        }}
      >
        <LazyImage
          source={{ uri: doctor?.profilePhoto }}
          style={{ width: 80, height: 80, borderRadius: 20 }}
        />
        <Text
          style={{
            fontSize: 12,
            fontWeight: "700",
            color: color.white,
            textAlign: "center",
            marginTop: 8,
          }}
        >
          4.5 <AntDesign name="star" size={12} color={color.white} />{" "}
        </Text>
      </View>
      <View>
        <Text
          style={{
            fontSize: 18,
            fontWeight: "700",
            color: color.white,
          }}
        >
          {doctor?.name}
        </Text>
        <Text
          style={{
            fontSize: 13,
            fontWeight: "500",
            color: "#B1A3D2",
            marginTop: 4,
          }}
        >
          {doctor?.position}
        </Text>
        <Text
          style={{
            fontSize: 13,
            fontWeight: "600",
            color: color.white,
            marginTop: 4,
          }}
        >
          {"15 + years of experience"}
        </Text>
        <Text
          style={{
            fontSize: 13,
            fontWeight: "bold",
            color: color.white,
            marginTop: 4,
            textDecorationLine: "underline",
          }}
        >
          4489+{" "}
          <Text
            style={{
              fontWeight: "400",
              letterSpacing: 0.5,
            }}
          >
            {" "}
            Patients stories
          </Text>
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({});
