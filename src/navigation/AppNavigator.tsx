import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useTheme } from "@react-navigation/native";
import { Image } from "react-native";
import HomeScreen from "../features/home/screens/HomeScreen";
import PokedexScreen from "../features/pokemon/screens/PokedexScreen";
import PokemonDetailsScreen from "../features/pokemon/screens/PokemonDetailsScreen";
import TrainerScreen from "../features/trainer/screens/TrainerScreen";
import { MainTabParamList, RootStackParamList } from "./types";

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tabs = createBottomTabNavigator<MainTabParamList>();

const MainTabs = () => {
  const { colors } = useTheme();

  return (
    <Tabs.Navigator
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.text,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
        },
      }}
    >
      <Tabs.Screen
        name="Pokedex"
        component={PokedexScreen}
        options={{
          title: "Pokédex",
          tabBarLabel: "Pokédex",
          tabBarIcon: ({ size }) => (
            <Image
              source={require("../shared/assets/images/pokebola-icono.png")}
              resizeMode="contain"
              style={{ width: size, height: size }}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="Trainer"
        component={TrainerScreen}
        options={{
          title: "Entrenador",
          tabBarLabel: "Profile",
          tabBarIcon: ({ size }) => (
            <Image
              source={require("../shared/assets/images/user.png")}
              resizeMode="contain"
              style={{ width: size, height: size }}
            />
          ),
        }}
      />
    </Tabs.Navigator>
  );
};

const AppNavigator = () => {
  const { colors } = useTheme();

  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: { backgroundColor: colors.card },
        headerTintColor: colors.text,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
      <Stack.Screen
        name="PokemonDetails"
        component={PokemonDetailsScreen}
        options={{ title: "Detail Pokémon", headerBackTitle: "Return" }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;
