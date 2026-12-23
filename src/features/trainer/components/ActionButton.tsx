import { Pressable, Text } from "react-native";
import { trainerStyles } from "../styles/trainerStyles";
import { ActionButtonProps } from "../types/trainerScreen";

const ActionButton = ({ label, onPress, colors, secondary = false }: ActionButtonProps) => (
  <Pressable
    accessibilityRole="button"
    onPress={onPress}
    style={[
      trainerStyles.actionButton,
      {
        backgroundColor: secondary ? colors.input : colors.primary,
        borderColor: secondary ? colors.border : colors.primary,
      },
    ]}
  >
    <Text style={[trainerStyles.actionText, { color: secondary ? colors.text : colors.onAccent }]}>{label}</Text>
  </Pressable>
);

export default ActionButton;
