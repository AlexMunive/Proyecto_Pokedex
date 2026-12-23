import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { trainerStyles } from "../styles/trainerStyles";
import LandscapeBackground from "../../../shared/components/LandscapeBackground";
import { useAppColors } from "../../../shared/hooks/useAppColors";
import { useTrainerStore } from "../store/useTrainerStore";
import { useAppStore } from "../../../shared/store/useAppStore";
import { TrainerProfile } from "../types/trainer";
import { spacing } from "../../../shared/styles/designTokens";
import ActionButton from "../components/ActionButton";
import TrainerCard from "./TrainerCard";
import { trainerSchema } from "../schemas/trainerSchema";
import { TrainerFormValues } from "../types/trainerScreen";
import PersonalDetailsStep from "./PersonalDetailsStep";
import PreferencesStep from "./PreferencesStep";
import ReviewStep from "./ReviewStep";

const steps = ["Personal details", "Preferences", "Review"];

const TrainerScreen = () => {
  const colors = useAppColors();
  const trainerName = useTrainerStore((state) => state.trainerName);
  const trainerProfile = useTrainerStore((state) => state.trainerProfile);
  const saveTrainerProfile = useTrainerStore((state) => state.saveTrainerProfile);
  const isDark = useAppStore((state) => state.isDark);
  const toggleTheme = useAppStore((state) => state.toggleTheme);
  const [step, setStep] = useState(0);
  const [editing, setEditing] = useState(!trainerProfile);

  const {
    handleSubmit,
    reset,
    setValue,
    trigger,
    watch,
    formState: { errors },
  } = useForm<TrainerFormValues>({
    resolver: zodResolver(trainerSchema),
    defaultValues: {
      fullName: trainerProfile?.fullName ?? trainerName,
      age: trainerProfile ? String(trainerProfile.age) : "",
      email: trainerProfile?.email ?? "",
      department: trainerProfile?.department ?? "",
      province: trainerProfile?.province ?? "",
      district: trainerProfile?.district ?? "",
      favoriteType: trainerProfile?.favoriteType,
    },
  });

  const values = watch();

  const continueToPreferences = async () => {
    if (await trigger(["fullName", "age", "email"])) setStep(1);
  };

  const continueToReview = async () => {
    if (await trigger(["department", "province", "district", "favoriteType"])) setStep(2);
  };

  const saveProfile = (formValues: TrainerFormValues) => {
    const profile: TrainerProfile = {
      fullName: formValues.fullName.trim(),
      age: Number(formValues.age),
      email: formValues.email.trim(),
      department: formValues.department,
      province: formValues.province,
      district: formValues.district,
      favoriteType: formValues.favoriteType,
    };
    saveTrainerProfile(profile);
    setEditing(false);
    setStep(0);
  };

  const editProfile = () => {
    if (trainerProfile) {
      reset({
        fullName: trainerProfile.fullName,
        age: String(trainerProfile.age),
        email: trainerProfile.email,
        department: trainerProfile.department,
        province: trainerProfile.province,
        district: trainerProfile.district,
        favoriteType: trainerProfile.favoriteType,
      });
    }
    setEditing(true);
    setStep(0);
  };

  return (
    <SafeAreaView edges={["top", "left", "right"]} style={{ flex: 1, backgroundColor: "transparent" }}>
      <LandscapeBackground />
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={trainerStyles.content} keyboardShouldPersistTaps="handled">
          <Text style={[trainerStyles.title, { color: colors.text }]}>
            {editing ? "Trainer card" : "Trainer profile"}
          </Text>

          {!editing && trainerProfile ? (
            <TrainerCard profile={trainerProfile} colors={colors} onEdit={editProfile} />
          ) : (
            <>
              <View style={trainerStyles.progressRow}>
                {steps.map((label, index) => {
                  const active = index === step;
                  const completed = index < step;
                  return (
                    <View key={label} style={trainerStyles.progressItem}>
                      {index < steps.length - 1 ? (
                        <View
                          pointerEvents="none"
                          style={[
                            trainerStyles.progressConnector,
                            { borderColor: completed ? colors.primary : colors.border },
                          ]}
                        />
                      ) : null}
                      <View
                        style={[
                          trainerStyles.progressDot,
                          {
                            backgroundColor: active || completed ? colors.primary : colors.border,
                          },
                        ]}
                      >
                        <Text style={trainerStyles.progressNumber}>{completed ? "✓" : index + 1}</Text>
                      </View>
                      <Text style={[trainerStyles.progressLabel, { color: active ? colors.text : colors.muted }]}>
                        {label}
                      </Text>
                    </View>
                  );
                })}
              </View>

              <View
                style={[
                  trainerStyles.cardSurface,
                  { padding: spacing.xl },
                  { backgroundColor: colors.card, borderColor: colors.border },
                ]}
              >
                {step === 0 ? (
                  <PersonalDetailsStep values={values} errors={errors} setValue={setValue} colors={colors} />
                ) : null}
                {step === 1 ? (
                  <PreferencesStep values={values} errors={errors} setValue={setValue} colors={colors} />
                ) : null}
                {step === 2 ? <ReviewStep values={values} colors={colors} /> : null}

                {step === 0 ? (
                  <ActionButton label="Continue" onPress={continueToPreferences} colors={colors} />
                ) : (
                  <View style={trainerStyles.actions}>
                    <ActionButton label="Back" onPress={() => setStep(step - 1)} colors={colors} secondary />
                    <ActionButton
                      label={step === 1 ? "Review card" : "Save card"}
                      onPress={step === 1 ? continueToReview : () => void handleSubmit(saveProfile)()}
                      colors={colors}
                    />
                  </View>
                )}
              </View>
            </>
          )}

          <View style={[trainerStyles.themeCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={{ flex: 1 }}>
              <Text style={[trainerStyles.themeTitle, { color: colors.text }]}>Appearance</Text>
              <Text style={[trainerStyles.themeDescription, { color: colors.muted }]}>
                {isDark ? "Dark theme enabled" : "Light theme enabled"}
              </Text>
            </View>
            <Pressable
              accessibilityRole="switch"
              accessibilityState={{ checked: isDark }}
              onPress={toggleTheme}
              style={[trainerStyles.themeButton, { backgroundColor: colors.primary }]}
            >
              <Text style={trainerStyles.themeButtonText}>{isDark ? "Light" : "Dark"}</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default TrainerScreen;
