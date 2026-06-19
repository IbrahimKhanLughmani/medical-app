import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Platform,
  TextInput,
} from "react-native";
import { LazyImage } from "@/components/LazyImage";
import { Ionicons } from "@expo/vector-icons";
import { useDispatch, useSelector } from "react-redux";
import { fetchMessages } from "@/store/slices";
import { MessagesSkeleton } from "./MessagesSkeleton";
import color from "@/constant/color";

export const Messages = () => {
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");

  const { data: messages, loading } = useSelector((state) => state.messages);
  const { data: doctors } = useSelector((state) => state.doctors);

  useEffect(() => {
    if (messages.length === 0) dispatch(fetchMessages());
  }, []);

  const getDoctor = (id) => doctors.find((d) => d.id === id);

  const filtered = messages.filter((m) => {
    const doc = getDoctor(m.doctorId);
    return doc?.name.toLowerCase().includes(search.toLowerCase()) ?? true;
  });

  const renderItem = ({ item }) => {
    const doctor = getDoctor(item.doctorId);
    return (
      <TouchableOpacity style={styles.row} activeOpacity={0.75}>
        <View style={styles.avatarWrap}>
          {doctor?.profilePhoto ? (
            <LazyImage source={{ uri: doctor.profilePhoto }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, styles.avatarPlaceholder]}>
              <Ionicons name="person" size={22} color={color.primaryColor} />
            </View>
          )}
          <View style={styles.onlineDot} />
        </View>
        <View style={styles.rowBody}>
          <View style={styles.rowTop}>
            <Text style={styles.name}>{doctor?.name ?? "Doctor"}</Text>
            <Text style={styles.time}>{item.time}</Text>
          </View>
          <View style={styles.rowBottom}>
            <Text style={styles.preview} numberOfLines={1}>
              {item.text}
            </Text>
            {item.unread > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{item.unread}</Text>
              </View>
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Messages</Text>
        <TouchableOpacity style={styles.composeButton}>
          <Ionicons name="create-outline" size={22} color={color.primaryColor} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={18} color="gray" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search conversations..."
          placeholderTextColor="#aaa"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {loading ? (
        <MessagesSkeleton />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Ionicons name="chatbubbles-outline" size={48} color="#ddd" />
              <Text style={styles.emptyText}>No conversations found</Text>
            </View>
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.white,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: Platform.OS === "ios" ? 10 : 30,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: color.black,
  },
  composeButton: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: color.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: color.primaryLight,
    borderRadius: 14,
    marginHorizontal: 20,
    marginBottom: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: color.black,
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 110,
  },
  separator: {
    height: 1,
    backgroundColor: "#F5F5F5",
    marginLeft: 74,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    gap: 14,
  },
  avatarWrap: {
    position: "relative",
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 16,
  },
  avatarPlaceholder: {
    backgroundColor: color.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },
  onlineDot: {
    position: "absolute",
    bottom: 1,
    right: 1,
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: "#4CAF50",
    borderWidth: 2,
    borderColor: color.white,
  },
  rowBody: {
    flex: 1,
  },
  rowTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  name: {
    fontSize: 15,
    fontWeight: "700",
    color: color.black,
  },
  time: {
    fontSize: 12,
    color: "gray",
  },
  rowBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  preview: {
    flex: 1,
    fontSize: 13,
    color: "gray",
    marginRight: 8,
  },
  badge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: color.primaryColor,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 5,
  },
  badgeText: {
    fontSize: 11,
    color: color.white,
    fontWeight: "700",
  },
  empty: {
    alignItems: "center",
    paddingTop: 60,
    gap: 12,
  },
  emptyText: {
    color: "gray",
    fontSize: 15,
  },
});
