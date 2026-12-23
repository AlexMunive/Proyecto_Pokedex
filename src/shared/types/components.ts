import { PropsWithChildren } from "react";
import type { SafeAreaViewProps } from "react-native-safe-area-context";

export interface MessageStateProps {
  message: string;
  loading?: boolean;
  onRetry?: () => void;
}

export type ScreenProps = PropsWithChildren<{
  scrollable?: boolean;
  edges?: SafeAreaViewProps["edges"];
}>;
