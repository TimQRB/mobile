import React from "react";
import { Button, Text, View } from "react-native";
import { router } from "expo-router";

const SignIn = () => {
  return (
    <View className="items-center gap-2">
      <Text>Sign In</Text>
      <Button
        title="Sign Up"
        onPress={() => router.push("/(auth)/sign-up")}
      />
    </View>
  );
};

export default SignIn;

