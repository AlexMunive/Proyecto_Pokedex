import { Picker } from "@react-native-picker/picker";
import { Text, View } from "react-native";
import { spacing } from "../../../shared/styles/designTokens";
import { trainerStyles } from "../styles/trainerStyles";
import { LocationPickerProps } from "../types/trainerScreen";

const LocationPicker = ({ label, value, options, onChange, colors, error, disabled = false }: LocationPickerProps) => (
  <View style={{ marginBottom: spacing.lg }}>
    <Text style={[trainerStyles.fieldLabel, { color: colors.text }]}>{label}</Text>
    <View
      pointerEvents={disabled ? "none" : "auto"}
      style={[
        trainerStyles.pickerContainer,
        { borderColor: colors.border, backgroundColor: colors.input, opacity: disabled ? 0.5 : 1 },
      ]}
    >
      <Picker
        accessibilityLabel={label}
        accessibilityState={{ disabled }}
        enabled={!disabled}
        selectedValue={value}
        onValueChange={onChange}
        style={{ color: colors.text }}
      >
        <Picker.Item label={`Select ${label.toLowerCase()}`} value="" />
        {options.map((option) => (
          <Picker.Item key={option.code} label={option.name} value={option.code} />
        ))}
      </Picker>
    </View>
    {error ? (
      <Text accessibilityRole="alert" style={[trainerStyles.error, { color: colors.danger }]}>
        {error}
      </Text>
    ) : null}
  </View>
);

export default LocationPicker;
