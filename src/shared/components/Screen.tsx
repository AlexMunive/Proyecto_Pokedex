import { useTheme } from "@react-navigation/native";
import { Keyboard, TouchableWithoutFeedback } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import LandscapeBackground from "./LandscapeBackground";
import { ScreenProps } from "../types/components";

const Screen = ({ children, scrollable = false, edges }: ScreenProps) => {
  const { colors } = useTheme();

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false} disabled={scrollable}>
      <SafeAreaView edges={edges} style={{ flex: 1, backgroundColor: colors.background }}>
        <LandscapeBackground />
        {children}
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
};

export default Screen;
