const statLabels: Record<string, string> = {
  "special-attack": "SPECIAL-\nATTACK",
  "special-defense": "SPECIAL-\nDEFENSE",
};

export const formatStatName = (name: string): string =>
  statLabels[name] ?? name.toUpperCase();
