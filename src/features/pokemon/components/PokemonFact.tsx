import { Text, View } from "react-native";
import { pokemonDetailsStyles as styles } from "../styles/pokemonDetailsStyles";
import { PokemonFactProps } from "../types/pokemonScreen";

const PokemonFact = ({ label, value, color }: PokemonFactProps) => (
  <View style={styles.fact}>
    <Text style={[styles.factLabel, { color: color.text }]}>{label}</Text>
    <Text style={[styles.factValue, { color: color.text }]}>{value}</Text>
  </View>
);

export default PokemonFact;
