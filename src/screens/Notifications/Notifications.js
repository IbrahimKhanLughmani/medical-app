import React, { useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useDispatch, useSelector } from "react-redux";
import { fetchNotifications } from "@/store/slices";
import { NotificationsSkeleton } from "./NotificationsSkeleton";
import color from "@/constant/color";

export const Notifications = () => {
  const dispatch = useDispatch();
  const { data: notifications, loading } = useSelector((state) => state.notifications);

  useEffect(() => {
    if (notifications.length === 0) dispatch(fetchNotifications());
  }, []);

  const unreadCount = notifications.filter((n) => n.unread).length;
  const newItems = notifications.filter((n) => n.unread);
  const earlierItems = notifications.filter((n) => !n.unread);

  const listData = [
    { type: "header", label: "New" },
    ...newItems.map((n) => ({ type: "item", ...n })),
    { type: "header", label: "Earlier" },
    ...earlierItems.map((n) => ({ type: "item", ...n })),
  ];

  const renderItem = ({ item }) => {
    if (item.type === "header") {
      return <Text style={styles.sectionLabel}>{item.label}</Text>;
    }
    return (
      <TouchableOpacity
        style={[styles.card, item.unread && styles.cardUnread]}
        activeOpacity={0.75}
      >
        <View style={[styles.iconWrap, { backgroundColor: item.iconBg }]}>
          <Ionicons name={item.icon} size={22} color={item.iconColor} />
        </View>
        <View style={styles.body}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>{item.title}</Text>
            {item.unread && <View style={styles.unreadDot} />}
          </View>
          <Text style={styles.bodyText} numberOfLines={2}>
            {item.body}
          </Text>
          <Text style={styles.time}>{item.time}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifications</Text>
        {unreadCount > 0 && (
          <View style={styles.countBadge}>
            <Text style={styles.countText}>{unreadCount} new</Text>
          </View>
        )}
      </View>

      {loading ? (
        <NotificationsSkeleton />
      ) : (
        <FlatList
          data={listData}
          keyExtractor={(item) =>
            item.type === "header" ? `header-${item.label}` : `item-${item.id}`
          }
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          scrollEventThrottle={16}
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
    gap: 10,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === "ios" ? 10 : 30,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: color.black,
  },
  countBadge: {
    backgroundColor: color.primaryLight,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  countText: {
    fontSize: 12,
    color: color.primaryColor,
    fontWeight: "600",
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "gray",
    marginBottom: 10,
    marginTop: 4,
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 110,
  },
  card: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 14,
    backgroundColor: color.white,
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 1,
  },
  cardUnread: {
    backgroundColor: color.primaryLight,
    shadowOpacity: 0,
    elevation: 0,
  },
  iconWrap: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  body: {
    flex: 1,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
  },
  title: {
    fontSize: 14,
    fontWeight: "700",
    color: color.black,
  },
  unreadDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: color.primaryColor,
  },
  bodyText: {
    fontSize: 13,
    color: "gray",
    lineHeight: 18,
    marginBottom: 6,
  },
  time: {
    fontSize: 11,
    color: "#bbb",
  },
});
