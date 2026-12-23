import { StyleSheet } from 'react-native';
import { borders, fontSizes, fontWeights, spacing } from '../../../shared/styles/designTokens';
import { lightColors } from '../../../shared/theme/theme';

export const trainerStyles = StyleSheet.create({
  cardSurface: {
    borderWidth: 1,
    borderRadius: borders.md,
  },
  input: {
    minHeight: 52,
    borderWidth: 1,
    borderRadius: borders.sm,
    paddingHorizontal: spacing.lg,
    fontSize: fontSizes.md,
  },
  error: {
    marginTop: spacing.sm,
    fontSize: fontSizes.sm,
  },
  content: {
    padding: spacing.xl,
    paddingBottom: spacing.xxxxl,
  },
  title: {
    fontSize: fontSizes.h2,
    fontWeight: fontWeights.black,
    marginBottom: spacing.xl,
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
  },
  progressItem: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.sm,
  },
  progressConnector: {
    position: 'absolute',
    top: 14,
    left: '50%',
    right: '-50%',
    marginHorizontal: 19,
    borderTopWidth: 2,
    borderStyle: 'dashed',
  },
  progressDot: {
    width: 30,
    height: 30,
    borderRadius: borders.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressNumber: {
    color: lightColors.onAccent,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.extraBold,
  },
  progressLabel: {
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.semiBold,
    textAlign: 'center',
  },
  stepTitle: {
    fontSize: fontSizes.h3,
    fontWeight: fontWeights.extraBold,
  },
  description: {
    fontSize: fontSizes.sm,
    lineHeight: 20,
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },
  fieldLabel: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.bold,
    marginBottom: spacing.sm,
  },
  pickerContainer: {
    borderWidth: 1,
    borderRadius: borders.sm,
    overflow: 'hidden',
  },
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  option: {
    borderWidth: 1,
    borderRadius: borders.pill,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  optionText: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.bold,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginTop: spacing.xxl,
  },
  actionButton: {
    flex: 1,
    minHeight: 48,
    borderWidth: 1,
    borderRadius: borders.sm,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionText: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.extraBold,
    textAlign: 'center',
  },
  reviewRow: {
    minHeight: 42,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  reviewValue: {
    flex: 1,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.bold,
    textAlign: 'right',
  },
  trainerCard: {
    overflow: 'hidden',
    padding: spacing.xl,
  },
  cardAccent: {
    height: 5,
    marginHorizontal: -spacing.xl,
    marginTop: -spacing.xl,
    marginBottom: spacing.xl,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  cardEyebrow: {
    fontSize: fontSizes.xs,
    letterSpacing: 1,
    fontWeight: fontWeights.extraBold,
  },
  cardTitle: {
    fontSize: fontSizes.lg,
    fontWeight: fontWeights.extraBold,
    marginTop: spacing.xs,
  },
  cardBall: {
    fontSize: 34,
    fontWeight: fontWeights.black,
  },
  trainerName: {
    fontSize: fontSizes.h2,
    fontWeight: fontWeights.black,
    marginBottom: spacing.md,
  },
  cardDivider: {
    height: 1,
    marginBottom: spacing.xs,
  },
  editButton: {
    minHeight: 44,
    borderWidth: 1,
    borderRadius: borders.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xl,
  },
  themeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: borders.sm,
    padding: spacing.lg,
    marginTop: spacing.xl,
  },
  themeTitle: {
    fontSize: fontSizes.md,
    fontWeight: fontWeights.extraBold,
  },
  themeDescription: {
    fontSize: fontSizes.sm,
    marginTop: spacing.xs,
  },
  themeButton: {
    minWidth: 78,
    borderRadius: borders.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  themeButtonText: {
    color: lightColors.onAccent,
    fontWeight: fontWeights.extraBold,
  },
});
