import { CustomHeader } from "@/src/components/CustomHeader";
import { ErrorBoundary } from "@/src/components/ErrorBoundary";
import { MenuDrawer } from "@/src/components/MenuDrawer";
import { useMenuStore } from "@/src/store/useMenuStore";
import { Stack } from "expo-router";
import React, { useEffect } from "react";

const renderHeader = () => <CustomHeader />;

export default function RootLayout() {
  const loadMenu = useMenuStore((s) => s.loadMenu);

  useEffect(() => {
    loadMenu();
  }, [loadMenu]);

  return (
    <ErrorBoundary>
      <Stack screenOptions={{ header: renderHeader }} />
      <MenuDrawer />
    </ErrorBoundary>
  );
}
