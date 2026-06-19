import React, { useEffect } from "react";
import { Image, View, StyleSheet } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  Easing,
  cancelAnimation,
} from "react-native-reanimated";

const AnimatedImage = Animated.createAnimatedComponent(Image);

export const LazyImage = ({ style, onLoad, ...props }) => {
  const imageOpacity = useSharedValue(0);
  const skeletonOpacity = useSharedValue(1);
  const flatStyle = StyleSheet.flatten(style) ?? {};

  useEffect(() => {
    skeletonOpacity.value = withRepeat(
      withTiming(0.4, { duration: 750, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, []);

  const imageStyle = useAnimatedStyle(() => ({ opacity: imageOpacity.value }));
  const skeletonStyle = useAnimatedStyle(() => ({ opacity: skeletonOpacity.value }));

  const handleLoad = (e) => {
    cancelAnimation(skeletonOpacity);
    skeletonOpacity.value = withTiming(0, { duration: 200 });
    imageOpacity.value = withTiming(1, { duration: 300 });
    onLoad?.(e);
  };

  return (
    <View style={[flatStyle, { overflow: "hidden" }]}>
      <Animated.View
        style={[
          StyleSheet.absoluteFill,
          { backgroundColor: "#E0E4F0", borderRadius: flatStyle.borderRadius ?? 0 },
          skeletonStyle,
        ]}
      />
      <AnimatedImage
        {...props}
        style={[StyleSheet.absoluteFill, imageStyle]}
        onLoad={handleLoad}
      />
    </View>
  );
};
