import { Pressable, Text } from "react-native";
import { trainerStyles } from "../styles/trainerStyles";
import { OptionButtonProps } from "../types/trainerScreen";

const OptionButton = ({ label, selected, onPress, colors }: OptionButtonProps) => (
  <Pressable
    accessibilityRole="radio"
    accessibilityState={{ selected }}
    onPress={onPress}
    style={[
      trainerStyles.option,
      { backgroundColor: selected ? colors.primary : colors.input, borderColor: selected ? colors.primary : colors.border },
    ]}
  >
    <Text style={[trainerStyles.optionText, { color: selected ? colors.onAccent : colors.text }]}>
      {label}
    </Text>
  </Pressable>
);

export default OptionButton;
