import { Text, TextInput, View } from "react-native";
import { spacing } from "../../../shared/styles/designTokens";
import { trainerStyles } from "../styles/trainerStyles";
import { FormFieldProps } from "../types/trainerScreen";

const FormField = ({
  label,
  placeholder,
  value,
  onChangeText,
  colors,
  error,
  keyboardType = "default",
  autoCapitalize = "sentences",
}: FormFieldProps) => (
  <View style={{ marginBottom: spacing.lg }}>
    <Text style={[trainerStyles.fieldLabel, { color: colors.text }]}>{label}</Text>
    <TextInput
      accessibilityLabel={label}
      autoCapitalize={autoCapitalize}
      keyboardType={keyboardType}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={colors.muted}
      returnKeyType="next"
      style={[
        trainerStyles.input,
        { backgroundColor: colors.input, borderColor: error ? colors.accent : colors.border, color: colors.text },
      ]}
      value={value}
    />
    {error ? (
      <Text accessibilityRole="alert" style={[trainerStyles.error, { color: colors.danger }]}>
        {error}
      </Text>
    ) : null}
  </View>
);

export default FormField;
