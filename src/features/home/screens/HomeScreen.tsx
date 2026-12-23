import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useForm } from "react-hook-form";
import { Image, KeyboardAvoidingView, Platform, Pressable, Text, TextInput, View } from "react-native";

import Screen from "../../../shared/components/Screen";
import { useAppColors } from "../../../shared/hooks/useAppColors";
import { useTrainerStore } from "../../../features/trainer/store/useTrainerStore";
import { RootStackParamList } from "../../../navigation/types";
import { homeSchema } from "../schemas/homeSchema";
import { WelcomeForm } from "../types/home";
import { homeStyles } from "../styles/homeStyles";

const HomeScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList, "Home">>();

  const colors = useAppColors();
  const setTrainerName = useTrainerStore((state) => state.setTrainerName);

  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<WelcomeForm>({
    resolver: zodResolver(homeSchema),
    defaultValues: {
      name: "",
    },
  });

  const name = watch("name");

  const onSubmit = ({ name }: WelcomeForm) => {
    setTrainerName(name.trim());
    navigation.replace("MainTabs");
  };

  const submitForm = handleSubmit(onSubmit);

  return (
    <Screen>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={homeStyles.centeredContent}>
        <Image
          accessibilityLabel="Pokédex Logo"
          source={require("../../../shared/assets/images/pokedex_logo.png")}
          resizeMode="contain"
          style={homeStyles.logo}
        />

        <View
          style={[
            homeStyles.card,
            { backgroundColor: colors.homeCard, borderColor: colors.homeBorder, shadowColor: colors.text },
          ]}
        >
          <Text style={[homeStyles.title, { color: colors.text }]}>¡Hi, trainer!</Text>

          <Text style={[homeStyles.description, { color: colors.muted }]}>To start, tell me your trainer name.</Text>

          <View
            style={[
              homeStyles.inputContainer,
              {
                backgroundColor: colors.homeInput,
                borderColor: errors.name ? colors.danger : colors.homeBorder,
                shadowColor: colors.text,
              },
            ]}
          >
            <Image
              accessible={false}
              source={require("../../../shared/assets/images/icon-user.png")}
              style={[homeStyles.inputIcon, { tintColor: colors.muted }]}
            />
            <TextInput
              accessibilityLabel="Trainer name"
              maxLength={50}
              onChangeText={(value) =>
                setValue("name", value, {
                  shouldValidate: Boolean(errors.name),
                })
              }
              onSubmitEditing={() => void submitForm()}
              placeholder="Trainer name"
              placeholderTextColor={colors.muted}
              returnKeyType="done"
              style={[homeStyles.input, { color: colors.text }]}
              value={name}
            />
          </View>

          {errors.name ? (
            <Text accessibilityRole="alert" style={[homeStyles.error, { color: colors.danger }]}>
              {errors.name.message}
            </Text>
          ) : null}

          <Pressable
            accessibilityRole="button"
            onPress={() => void submitForm()}
            style={({ pressed }) => [
              homeStyles.button,
              { backgroundColor: colors.accent, borderColor: colors.homeBorder, shadowColor: colors.accentDark },
              pressed && homeStyles.buttonPressed,
            ]}
          >
            <Text style={[homeStyles.buttonText, { color: colors.onAccent }]}>Start</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
};

export default HomeScreen;
