import React, { useEffect } from "react";
import { StyleSheet } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from "react-native-reanimated";

import { BRAND_COLOR } from "@/src/constants";

const PROGRESS_BAR_HEIGHT = 3;

export const ProgressBar = ({ loading }: { loading: boolean }) => {
  const progress = useSharedValue(0);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (loading) {
      progress.value = 0;
      opacity.value = 1;
      progress.value = withTiming(90, {
        duration: 8000,
        easing: Easing.out(Easing.cubic),
      });
    } else {
      progress.value = withTiming(100, { duration: 200 });
      opacity.value = withSequence(
        withTiming(1, { duration: 200 }),
        withTiming(0, { duration: 300 }),
      );
    }
  }, [loading, progress, opacity]);

  const barStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const fillStyle = useAnimatedStyle(() => ({
    width: `${progress.value}%`,
  }));

  return (
    <Animated.View style={[styles.progressBar, barStyle]}>
      <Animated.View style={[styles.progressFill, fillStyle]} />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  progressBar: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: PROGRESS_BAR_HEIGHT,
    backgroundColor: "rgba(0, 0, 0, 0.05)",
  },
  progressFill: {
    height: PROGRESS_BAR_HEIGHT,
    backgroundColor: BRAND_COLOR,
  },
});
