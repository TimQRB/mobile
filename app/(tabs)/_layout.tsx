import React from "react";
import { Redirect, Slot } from "expo-router";

export default function Layout() {
  const isAuthenticated: boolean = true;

  if (!isAuthenticated) return <Redirect href="/(auth)/sign-in" />;

  return <Slot />;
}

