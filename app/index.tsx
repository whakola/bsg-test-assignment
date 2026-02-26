import { WebView } from "@/src/components/WebView";
import { DEEP_LINK_MAP } from "@/src/constants";
import { useMenuStore } from "@/src/store/useMenuStore";
import * as Linking from "expo-linking";
import React, { useEffect } from "react";

export default function IndexScreen() {
  const currentUrl = useMenuStore((s) => s.currentUrl);

  useEffect(() => {
    const handleDeepLink = (event: { url: string }) => {
      if (!event.url) return;

      const { hostname } = Linking.parse(event.url);
      if (!hostname) return;

      const cleanedPath = hostname.replace(/^\//, "");
      const mappedLink = DEEP_LINK_MAP[cleanedPath];
      if (mappedLink) useMenuStore.getState().setCurrentUrl(mappedLink);
    };

    const subscription = Linking.addEventListener("url", handleDeepLink);

    Linking.getInitialURL().then((url) => {
      if (url) handleDeepLink({ url });
    });

    return () => subscription.remove();
  }, []);

  return <WebView url={currentUrl} />;
}
