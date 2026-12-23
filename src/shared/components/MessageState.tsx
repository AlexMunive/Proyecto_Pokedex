import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { MessageStateProps } from "../types/components";
import { useAppColors } from "../hooks/useAppColors";
import { messageStateStyles } from "../styles/messageStateStyles";

const MessageState = ({ message, loading = false, onRetry }: MessageStateProps) => {
  const colors = useAppColors();

  return (
    <View style={messageStateStyles.container}>
      {loading ? <ActivityIndicator color={colors.primary} size="large" /> : null}
      <Text style={[messageStateStyles.message, { color: colors.text }]}>{message}</Text>
      {onRetry ? (
        <Pressable
          accessibilityRole="button"
          onPress={onRetry}
          style={[messageStateStyles.retryButton, { backgroundColor: colors.primary }]}
        >
          <Text style={[messageStateStyles.retryButtonText, { color: colors.onAccent }]}>Try again</Text>
        </Pressable>
      ) : null}
    </View>
  );
};

export default MessageState;
