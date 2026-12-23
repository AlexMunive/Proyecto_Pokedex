import { Text, View } from "react-native";
import MessageState from "../../../shared/components/MessageState";
import { spacing } from "../../../shared/styles/designTokens";
import { useGetPokemonTypes } from "../../pokemon/hooks/usePokemonQueries";
import LocationPicker from "../components/LocationPicker";
import OptionButton from "../components/OptionButton";
import ubigeo from "../data/peruUbigeo.json";
import { trainerStyles } from "../styles/trainerStyles";
import { TrainerStepProps } from "../types/trainerScreen";

const PreferencesStep = ({ values, errors, setValue, colors }: TrainerStepProps) => {
  const { data: pokemonTypesData, isError, isLoading, refetch } = useGetPokemonTypes();

  const handleRetry = () => {
    refetch();
  };

  return (
    <View>
      <Text style={[trainerStyles.stepTitle, { color: colors.text }]}>Your preferences</Text>
      <Text style={[trainerStyles.description, { color: colors.muted }]}>
        Choose your location and your favorite Pokémon type.
      </Text>
      <LocationPicker
        label="Department"
        value={values.department}
        options={ubigeo.departments}
        colors={colors}
        error={errors.department?.message}
        onChange={(department) => {
          if (department === values.department) return;
          setValue("province", "");
          setValue("district", "");
          setValue("department", department, { shouldValidate: Boolean(errors.department) });
        }}
      />
      <LocationPicker
        label="Province"
        value={values.province}
        options={ubigeo.provinces.filter((province) => province.departmentCode === values.department)}
        colors={colors}
        error={errors.province?.message}
        disabled={!values.department}
        onChange={(province) => {
          if (province === values.province) return;
          setValue("district", "");
          setValue("province", province, { shouldValidate: Boolean(errors.province) });
        }}
      />
      <LocationPicker
        label="District"
        value={values.district}
        options={ubigeo.districts.filter((district) => district.provinceCode === values.province)}
        colors={colors}
        error={errors.district?.message}
        disabled={!values.province}
        onChange={(district) => setValue("district", district, { shouldValidate: Boolean(errors.district) })}
      />
      <Text style={[trainerStyles.fieldLabel, { marginTop: spacing.xxl, color: colors.text }]}>
        Favorite Pokémon type
      </Text>
      {isError ? (
        <MessageState message="Failed to load Pokémon types." onRetry={handleRetry} />
      ) : isLoading ? (
        <MessageState message="Loading Pokémon types..." loading />
      ) : pokemonTypesData && pokemonTypesData.results.length > 0 ? (
        <View style={trainerStyles.options}>
          {pokemonTypesData.results.map((type) => (
            <OptionButton
              key={type.name}
              label={type.name}
              selected={values.favoriteType === type.name}
              onPress={() => setValue("favoriteType", type.name, { shouldValidate: true })}
              colors={colors}
            />
          ))}
        </View>
      ) : (
        <MessageState message="No Pokémon types available." onRetry={handleRetry} />
      )}
      {errors.favoriteType?.message ? (
        <Text accessibilityRole="alert" style={[trainerStyles.error, { color: colors.danger }]}>
          {errors.favoriteType.message}
        </Text>
      ) : null}
    </View>
  );
};

export default PreferencesStep;
