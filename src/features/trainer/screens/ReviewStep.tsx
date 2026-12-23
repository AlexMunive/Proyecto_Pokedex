import { Text, View } from "react-native";
import { trainerStyles } from "../styles/trainerStyles";
import { ReviewStepProps } from "../types/trainerScreen";
import ReviewRow from "../components/ReviewRow";
import LocationRows from "../components/LocationRows";

const ReviewStep = ({ values, colors }: ReviewStepProps) => {
  return (
    <View>
      <Text style={[trainerStyles.stepTitle, { color: colors.text }]}>Review your details</Text>
      <Text style={[trainerStyles.description, { color: colors.muted }]}>
        Confirm your information before saving your card.
      </Text>
      <ReviewRow label="Name" value={values.fullName} colors={colors} />
      <ReviewRow label="Age" value={`${values.age} years`} colors={colors} />
      <ReviewRow label="Email" value={values.email} colors={colors} />
      <LocationRows location={values} colors={colors} />
      <ReviewRow label="Favorite type" value={values.favoriteType} colors={colors} />
    </View>
  );
};

export default ReviewStep;
