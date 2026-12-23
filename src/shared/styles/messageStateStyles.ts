import { StyleSheet } from "react-native";
import {
  borders,
  fontSizes,
  fontWeights,
  spacing,
} from "./designTokens";

export const messageStateStyles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xxl,
    gap: spacing.md,
  },
  message: {
    fontSize: fontSizes.md,
    textAlign: "center",
  },
  retryButton: {
    minHeight: 52,
    borderRadius: borders.md,
    marginTop: spacing.md,
    paddingHorizontal: spacing.xl,
    alignItems: "center",
    justifyContent: "center",
  },
  retryButtonText: {
    fontSize: fontSizes.md,
    fontWeight: fontWeights.extraBold,
  },
});
