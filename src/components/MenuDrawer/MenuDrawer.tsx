import { Ionicons } from "@expo/vector-icons";
import React, { useCallback, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions
} from "react-native";
import Animated, {
  SlideInRight,
  SlideOutRight,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  BRAND_COLOR,
  BRAND_TEXT,
  HEADER_HEIGHT,
  ICON_SIZE,
} from "@/src/constants";
import { useMenuStore } from "@/src/store/useMenuStore";
import { MenuItemRow } from "./MenuItemRow";

const ANIMATION_DURATION = 300;

export const MenuDrawer = () => {
  const isMenuOpen = useMenuStore((s) => s.isMenuOpen);
  const menuItems = useMenuStore((s) => s.menuItems);
  const currentUrl = useMenuStore((s) => s.currentUrl);
  const closeMenu = useMenuStore((s) => s.closeMenu);
  const setCurrentUrl = useMenuStore((s) => s.setCurrentUrl);

  const { width: screenWidth } = useWindowDimensions();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const handleToggleExpand = useCallback((id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const handleOpenLink = useCallback(
    (url: string) => {
      setCurrentUrl(url);
      closeMenu();
    },
    [setCurrentUrl, closeMenu],
  );

  if (!isMenuOpen) return null;

  return (
    <View style={StyleSheet.absoluteFill}>
      <Animated.View
        entering={SlideInRight.duration(ANIMATION_DURATION)}
        exiting={SlideOutRight.duration(ANIMATION_DURATION)}
        style={[styles.drawer, { width: screenWidth }]}
      >
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.brandTitleTop}>Börse</Text>
              <Text style={styles.brandTitleBottom}>Stuttgart</Text>
            </View>
            <Pressable
              hitSlop={8}
              style={[
                styles.closeButton,
                { padding: (HEADER_HEIGHT - ICON_SIZE) / 2 },
              ]}
              onPress={closeMenu}
            >
              <Ionicons name="close" size={ICON_SIZE} color={BRAND_TEXT} />
            </Pressable>
          </View>

          <ScrollView
            style={styles.menuScroll}
            contentContainerStyle={styles.menuScrollContent}
          >
            {menuItems.map((item) => (
              <MenuItemRow
                key={item.id}
                item={item}
                currentUrl={currentUrl}
                expandedIds={expandedIds}
                onToggleExpand={handleToggleExpand}
                onOpenLink={handleOpenLink}
              />
            ))}
          </ScrollView>
        </SafeAreaView>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  drawer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: BRAND_COLOR,
  },
  safeArea: {
    flex: 1,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingLeft: 24,
    marginBottom: 24,
  },
  brandTitleTop: {
    color: BRAND_TEXT,
    fontSize: 24,
    fontWeight: "700",
  },
  brandTitleBottom: {
    color: BRAND_TEXT,
    fontSize: 24,
    fontWeight: "700",
    marginTop: -4,
  },
  closeButton: {
    padding: 12,
  },
  menuScroll: {
    flex: 1,
  },
  menuScrollContent: {
    paddingBottom: 32,
  },
});
