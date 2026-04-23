import React, { useEffect, useRef } from "react";
import { Animated } from "react-native";

export default function Screen({ children }: { children: React.ReactNode }) {
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fade, {
      toValue: 1,
      duration: 250,
      useNativeDriver: true,
    }).start();
  }, []);

  return <Animated.View style={{ flex: 1, opacity: fade }}>{children}</Animated.View>;
}
