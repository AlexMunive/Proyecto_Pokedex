import { Text, View } from "react-native";
import FormField from "../components/FormField";
import { trainerStyles } from "../styles/trainerStyles";
import { TrainerStepProps } from "../types/trainerScreen";

const PersonalDetailsStep = ({ values, errors, setValue, colors }: TrainerStepProps) => {
  return (
    <View>
      <Text style={[trainerStyles.stepTitle, { color: colors.text }]}>Personal details</Text>
      <Text style={[trainerStyles.description, { color: colors.muted }]}>Complete your details to create your card.</Text>
      <FormField
        label="Full name"
        placeholder="Eg. Ash Ketchum"
        value={values.fullName}
        onChangeText={(value) => setValue("fullName", value, { shouldValidate: Boolean(errors.fullName) })}
        colors={colors}
        error={errors.fullName?.message}
        autoCapitalize="words"
      />
      <FormField
        label="Age"
        placeholder="Your age"
        value={values.age}
        onChangeText={(value) => setValue("age", value, { shouldValidate: Boolean(errors.age) })}
        colors={colors}
        error={errors.age?.message}
        keyboardType="number-pad"
      />
      <FormField
        label="Email"
        placeholder="trainer@email.com"
        value={values.email}
        onChangeText={(value) => setValue("email", value, { shouldValidate: Boolean(errors.email) })}
        colors={colors}
        error={errors.email?.message}
        keyboardType="email-address"
        autoCapitalize="none"
      />
    </View>
  );
};

export default PersonalDetailsStep;
