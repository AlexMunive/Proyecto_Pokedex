import { StyleSheet } from "react-native";

export const landscapeBackgroundStyles = StyleSheet.create({
  background: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    overflow: "hidden",
  },
  hill: {
    position: "absolute",
    width: "150%",
    height: "75%",
    borderTopLeftRadius: 500,
    borderTopRightRadius: 500,
  },
  distantLeft: {
    top: "54%",
    left: "-65%",
  },
  distantRight: {
    top: "51%",
    left: "15%",
  },
  middleLeft: {
    top: "64%",
    left: "-65%",
  },
  middleRight: {
    top: "63%",
    left: "5%",
  },
  warm: {
    top: "72%",
    left: "-25%",
  },
  foreground: {
    top: "80%",
    left: "-55%",
  },
  foregroundShade: {
    top: "85%",
    left: "0%",
  },
});
