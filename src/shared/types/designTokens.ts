export interface SpacingTokens {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  xxl: number;
  xxxl: number;
  xxxxl: number;
}

export interface BorderTokens {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  pill: number;
}

export interface OpacityTokens {
  pressed: number;
  disabled: number;
}

export interface FontSizeTokens {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  h3: number;
  h2: number;
  h1: number;
}

export type FontWeight = '400' | '500' | '600' | '700' | '800' | '900';

export interface FontWeightTokens {
  normal: FontWeight;
  medium: FontWeight;
  semiBold: FontWeight;
  bold: FontWeight;
  extraBold: FontWeight;
  black: FontWeight;
}

export interface ZIndexTokens {
  tooltip: number;
  fixed: number;
  modal: number;
}
