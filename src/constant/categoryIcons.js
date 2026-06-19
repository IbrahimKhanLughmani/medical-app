import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { MaterialCommunityIcons } from "@expo/vector-icons";

const MAP = {
  Cardiology:    { lib: "ion", name: "heart",              bg: "#FDECEA", color: "#E53935" },
  Dentistry:     { lib: "mci", name: "tooth-outline",      bg: "#E3F2FD", color: "#1E88E5" },
  Neurology:     { lib: "mci", name: "brain",              bg: "#EDE7F6", color: "#7B1FA2" },
  Ophthalmology: { lib: "ion", name: "eye",                bg: "#E0F2F1", color: "#00897B" },
  Orthopedics:   { lib: "mci", name: "bone",               bg: "#FFF3E0", color: "#FB8C00" },
  Pediatrics:    { lib: "mci", name: "baby-face-outline",  bg: "#FCE4EC", color: "#E91E63" },
  Endocrinology: { lib: "mci", name: "needle",             bg: "#E8F5E9", color: "#43A047" },
};

const DEFAULT = { lib: "ion", name: "medkit", bg: "#F3E5F5", color: "#7B1FA2" };

export const getCategoryConfig = (name) => MAP[name] ?? DEFAULT;

export const CategoryIcon = ({ categoryName, size = 28 }) => {
  const { lib, name, color } = getCategoryConfig(categoryName);
  return lib === "mci"
    ? <MaterialCommunityIcons name={name} size={size} color={color} />
    : <Ionicons name={name} size={size} color={color} />;
};
