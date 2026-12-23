import { StyleSheet } from "react-native";
import { borders, fontSizes, fontWeights, opacity, spacing } from "../../../shared/styles/designTokens";

export const homeStyles = StyleSheet.create({
  centeredContent: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xxxxl,
  },
  logo: {
    width: "75%",
    maxWidth: 300,
    height: 110,
    flexShrink: 1,
    marginBottom: spacing.xxxxl,
  },
  card: {
    width: "100%",
    maxWidth: 460,
    padding: spacing.xxl,
    borderWidth: 1.5,
    borderRadius: borders.lg,
  },
  title: {
    fontSize: fontSizes.h1,
    fontWeight: fontWeights.black,
    textAlign: "center",
  },
  description: {
    fontSize: fontSizes.md,
    lineHeight: 23,
    marginTop: spacing.md,
    marginBottom: spacing.xxl,
    textAlign: "center",
  },
  inputContainer: {
    minHeight: 60,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    borderWidth: 1.5,
    borderRadius: borders.sm,
    paddingHorizontal: spacing.lg,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  inputIcon: {
    width: 22,
    height: 22,
  },
  input: {
    flex: 1,
    minHeight: 56,
    paddingVertical: 0,
    fontSize: fontSizes.md,
  },
  error: {
    marginTop: spacing.sm,
    fontSize: fontSizes.sm,
  },
  button: {
    minHeight: 60,
    borderRadius: borders.sm,
    borderWidth: 1,
    marginTop: spacing.lg,
    alignItems: "center",
    justifyContent: "center",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.24,
    shadowRadius: 8,
  },
  buttonPressed: {
    opacity: opacity.pressed,
  },
  buttonText: {
    fontSize: fontSizes.lg,
    fontWeight: fontWeights.extraBold,
  },
});
