import {
  BorderTokens,
  FontSizeTokens,
  FontWeightTokens,
  OpacityTokens,
  SpacingTokens,
  ZIndexTokens,
} from '../types/designTokens';

export const borders: BorderTokens = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  pill: 999,
};

export const opacity: OpacityTokens = {
  pressed: 0.8,
  disabled: 0.6,
};

export const spacing: SpacingTokens = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 28,
  xxxxl: 32,
};

export const fontSizes: FontSizeTokens = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  h3: 20,
  h2: 25,
  h1: 28,
};

export const fontWeights: FontWeightTokens = {
  normal: "400",
  medium: "500",
  semiBold: "600",
  bold: "700",
  extraBold: "800",
  black: "900",
};

export const zIndices: ZIndexTokens = {
  tooltip: 10,
  fixed: 100,
  modal: 1000,
};
