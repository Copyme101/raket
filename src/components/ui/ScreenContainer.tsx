import React from "react";
import { StyleSheet, View, ViewProps } from "react-native";
import { colors } from "../../theme/theme";

export default function ScreenContainer({ style, children, ...rest }: ViewProps) {
  return (
    <View style={[styles.container, style]} {...rest}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
