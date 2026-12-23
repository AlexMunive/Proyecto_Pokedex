import { Text, View } from "react-native";
import { fontSizes } from "../../../shared/styles/designTokens";
import { trainerStyles } from "../styles/trainerStyles";
import { ReviewRowProps } from "../types/trainerScreen";

const ReviewRow = ({ label, value, colors }: ReviewRowProps) => (
  <View style={[trainerStyles.reviewRow, { borderBottomColor: colors.border }]}>
    <Text style={{ fontSize: fontSizes.sm, color: colors.muted }}>{label}</Text>
    <Text style={[trainerStyles.reviewValue, { color: colors.text }]}>{value || "—"}</Text>
  </View>
);

export default ReviewRow;
