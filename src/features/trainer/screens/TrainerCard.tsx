import { Pressable, Text, View } from "react-native";
import { fontWeights } from "../../../shared/styles/designTokens";
import { trainerStyles } from "../styles/trainerStyles";
import { TrainerCardProps } from "../types/trainerScreen";
import ReviewRow from "../components/ReviewRow";
import LocationRows from "../components/LocationRows";

const TrainerCard = ({ profile, colors, onEdit }: TrainerCardProps) => {
  return (
    <View
      style={[
        trainerStyles.cardSurface,
        trainerStyles.trainerCard,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <View style={[trainerStyles.cardAccent, { backgroundColor: colors.primary }]} />
      <View style={trainerStyles.cardHeader}>
        <View>
          <Text style={[trainerStyles.cardEyebrow, { color: colors.muted }]}>POKÉDEX · OFFICIAL CARD</Text>
          <Text style={[trainerStyles.cardTitle, { color: colors.text }]}>Pokémon Trainer</Text>
        </View>
        <Text style={[trainerStyles.cardBall, { color: colors.accent }]}>◉</Text>
      </View>
      <Text style={[trainerStyles.trainerName, { color: colors.text }]}>{profile.fullName}</Text>
      <View style={[trainerStyles.cardDivider, { backgroundColor: colors.border }]} />
      <ReviewRow label="Age" value={`${profile.age} years`} colors={colors} />
      <ReviewRow label="Email" value={profile.email} colors={colors} />
      <LocationRows location={profile} colors={colors} />
      <ReviewRow label="Favorite type" value={profile.favoriteType} colors={colors} />
      <Pressable
        accessibilityRole="button"
        onPress={onEdit}
        style={[trainerStyles.editButton, { borderColor: colors.primary }]}
      >
        <Text style={{ color: colors.primary, fontWeight: fontWeights.extraBold }}>Edit card</Text>
      </Pressable>
    </View>
  );
};

export default TrainerCard;
