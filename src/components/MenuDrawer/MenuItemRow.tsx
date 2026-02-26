import { Ionicons } from "@expo/vector-icons";
import React, { useCallback } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { BRAND_TEXT } from "@/src/constants";
import type { MenuItem } from "@/src/types/menu";

const ITEM_TEXT_MUTED = "rgba(255, 255, 255, 0.7)";
const SELECTED_BG = "rgba(255, 255, 255, 0.12)";
const PRESSED_BG = "rgba(255, 255, 255, 0.06)";

export type MenuItemRowProps = {
  item: MenuItem;
  currentUrl: string;
  expandedIds: Record<string, boolean>;
  onToggleExpand: (id: string) => void;
  onOpenLink: (url: string) => void;
};

export const MenuItemRow = React.memo(
  ({
    item,
    currentUrl,
    expandedIds,
    onToggleExpand,
    onOpenLink,
  }: MenuItemRowProps) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedIds[item.id];
    const isSelected = !!(item.url && item.url === currentUrl);

    const handlePress = useCallback(() => {
      if (hasChildren) {
        onToggleExpand(item.id);
      } else if (item.url) {
        onOpenLink(item.url);
      }
    }, [hasChildren, item.id, item.url, onToggleExpand, onOpenLink]);

    return (
      <View>
        <Pressable
          onPress={handlePress}
          style={({ pressed }) => [
            styles.itemRow,
            pressed && styles.itemRowPressed,
            isSelected && styles.itemRowSelected,
          ]}
        >
          <Text style={styles.itemLabel}>{item.label}</Text>

          {hasChildren && (
            <Ionicons
              name={isExpanded ? "chevron-up" : "chevron-down"}
              size={18}
              color={ITEM_TEXT_MUTED}
            />
          )}
        </Pressable>

        {hasChildren && isExpanded && (
          <View style={styles.childrenContainer}>
            {item.children!.map((child) => (
              <MenuItemRow
                key={child.id}
                item={child}
                currentUrl={currentUrl}
                expandedIds={expandedIds}
                onToggleExpand={onToggleExpand}
                onOpenLink={onOpenLink}
              />
            ))}
          </View>
        )}
      </View>
    );
  },
);

const styles = StyleSheet.create({
  itemRow: {
    paddingHorizontal: 24,
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  itemRowPressed: {
    backgroundColor: PRESSED_BG,
  },
  itemRowSelected: {
    backgroundColor: SELECTED_BG,
  },
  itemLabel: {
    fontSize: 18,
    fontWeight: "600",
    color: BRAND_TEXT,
  },
  childrenContainer: {
    marginHorizontal: 24,
  },
});
