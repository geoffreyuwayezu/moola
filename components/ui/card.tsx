import React, { useEffect, useRef } from "react";
import { Animated } from "react-native";

type CardProps = {
  children: React.ReactNode;
};

export default function Card({ children }: CardProps) {
  const fade = useRef<Animated.Value | null>(null);

  if (!fade.current) {
    fade.current = new Animated.Value(0);
  }

  useEffect(() => {
    const animation = fade.current!;

    Animated.timing(animation, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  }, [fade]);

  return (
    <Animated.View
      style={{
        backgroundColor: "white",
        padding: 15,
        borderRadius: 14,
        marginVertical: 8,
        opacity: fade.current!,
      }}
    >
      {children}
    </Animated.View>
  );
}
