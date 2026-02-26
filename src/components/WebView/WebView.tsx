import React, { useCallback, useRef, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { WebView as RNWebView } from "react-native-webview";

import { BRAND_COLOR } from "@/src/constants";
import { ProgressBar } from "./ProgressBar";

type WebViewProps = {
  url: string;
};

export const WebView = React.memo(
  ({ url }: WebViewProps) => {
    const [isFirstLoad, setIsFirstLoad] = useState(true);
    const [isNavigating, setIsNavigating] = useState(false);
    const [hasError, setHasError] = useState(false);
    const webViewRef = useRef<RNWebView>(null);

    const handleReload = useCallback(() => {
      setHasError(false);
      setIsFirstLoad(true);
      webViewRef.current?.reload();
    }, []);

    const handleLoadStart = useCallback(() => {
      setHasError(false);
      setIsNavigating(true);
    }, []);

    const handleLoadEnd = useCallback(() => {
      setIsFirstLoad(false);
      setIsNavigating(false);
    }, []);

    const handleError = useCallback(() => {
      setIsFirstLoad(false);
      setIsNavigating(false);
      setHasError(true);
    }, []);

    if (hasError) {
      return (
        <View style={styles.errorContainer}>
          <Text style={styles.errorTitle}>Etwas ist schiefgelaufen</Text>
          <Text style={styles.errorMessage}>
            Die Seite konnte nicht geladen werden. Bitte versuche es erneut.
          </Text>
          <Pressable style={styles.retryButton} onPress={handleReload}>
            <Text style={styles.retryButtonText}>Erneut versuchen</Text>
          </Pressable>
        </View>
      );
    }

    return (
      <View style={styles.container}>
        <RNWebView
          ref={webViewRef}
          source={{ uri: url }}
          userAgent="bsgapp"
          onLoadStart={handleLoadStart}
          onLoadEnd={handleLoadEnd}
          onError={handleError}
          sharedCookiesEnabled
        />
        {!isFirstLoad && <ProgressBar loading={isNavigating} />}
        {isFirstLoad && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color={BRAND_COLOR} />
          </View>
        )}
      </View>
    );
  },
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255, 255, 255, 0.6)",
  },
  errorContainer: {
    flex: 1,
    paddingHorizontal: 24,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
    color: "#111827",
    textAlign: "center",
  },
  errorMessage: {
    fontSize: 14,
    color: "#4B5563",
    textAlign: "center",
    marginBottom: 24,
  },
  retryButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 100,
    backgroundColor: BRAND_COLOR,
  },
  retryButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
});
