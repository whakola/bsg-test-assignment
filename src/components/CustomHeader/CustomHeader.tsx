import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  BRAND_COLOR,
  BRAND_TEXT,
  HEADER_HEIGHT,
  ICON_SIZE,
} from "@/src/constants";
import { useMenuStore } from "@/src/store/useMenuStore";

export const CustomHeader = React.memo(() => {
  const insets = useSafeAreaInsets();
  const toggleMenu = useMenuStore((s) => s.toggleMenu);

  return (
    <View
      style={[
        styles.header,
        { paddingTop: insets.top, height: HEADER_HEIGHT + insets.top },
      ]}
    >
      <Text style={styles.headerTitle}>Börse Stuttgart</Text>
      <Pressable
        onPress={toggleMenu}
        hitSlop={8}
        style={[
          styles.iconButton,
          { padding: (HEADER_HEIGHT - ICON_SIZE) / 2 },
        ]}
      >
        <Ionicons name="menu-outline" size={ICON_SIZE} color={BRAND_TEXT} />
      </Pressable>
    </View>
  );
});

const styles = StyleSheet.create({
  header: {
    backgroundColor: BRAND_COLOR,
    justifyContent: "center",
  },
  headerTitle: {
    fontWeight: "700",
    color: BRAND_TEXT,
    textAlign: "center",
    fontSize: 18,
  },
  iconButton: {
    position: "absolute",
    right: 0,
    bottom: 0,
  },
});
