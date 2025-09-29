import { StyleSheet } from 'react-native';
import { COLORS, FONTS, FONT_SIZES, SPACING, BORDER_RADIUS } from '../constants';

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  
  scrollContainer: {
    flexGrow: 1,
  },

  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },

  section: {
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.xxl,
  },

  sectionBackground: {
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.xxl,
    backgroundColor: COLORS.background,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  column: {
    flexDirection: 'column',
  },

  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  spaceBetween: {
    justifyContent: 'space-between',
  },

  spaceAround: {
    justifyContent: 'space-around',
  },

  textCenter: {
    textAlign: 'center',
  },

  textLeft: {
    textAlign: 'left',
  },

  textRight: {
    textAlign: 'right',
  },

  heroTitle: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.hero,
    color: COLORS.primary,
    lineHeight: FONT_SIZES.hero * 1.2,
  },

  heading: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.heading,
    color: COLORS.primary,
    lineHeight: FONT_SIZES.heading * 1.2,
  },

  subHeading: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.xxxl,
    color: COLORS.textPrimary,
    lineHeight: FONT_SIZES.xxxl * 1.2,
  },

  title: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.xl,
    color: COLORS.textPrimary,
    lineHeight: FONT_SIZES.xl * 1.4,
  },

  bodyText: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.lg,
    color: COLORS.textPrimary,
    lineHeight: FONT_SIZES.lg * 1.6,
  },

  bodyTextSecondary: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.lg,
    color: COLORS.gray,
    lineHeight: FONT_SIZES.lg * 1.6,
  },

  caption: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textLight,
    lineHeight: FONT_SIZES.sm * 1.4,
  },

  button: {
    height: 60,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xxl,
  },

  primaryButton: {
    backgroundColor: COLORS.primary,
  },

  secondaryButton: {
    backgroundColor: COLORS.primaryDark,
  },

  buttonText: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.lg,
    color: COLORS.white,
  },

  input: {
    height: 60,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.xl,
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.lg,
    color: COLORS.textPrimary,
    backgroundColor: COLORS.white,
  },

  inputFocused: {
    borderColor: COLORS.primary,
  },

  inputError: {
    borderColor: '#ff4444',
  },

  errorText: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.sm,
    color: '#ff4444',
    marginTop: SPACING.xs,
  },

  card: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.xxl,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.24,
    shadowRadius: 23,
    elevation: 8,
  },

  shadow: {
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.24,
    shadowRadius: 23,
    elevation: 8,
  },
});
