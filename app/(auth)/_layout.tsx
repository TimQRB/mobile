import React from "react";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Slot } from "expo-router";

export default function AuthLayout() {
  return (
    <SafeAreaView className="flex-1 items-center justify-center">
      <Text className="mb-6">Layout Auth</Text>
      <Slot />
    </SafeAreaView>
  );
}

