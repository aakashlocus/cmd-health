import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { COLORS, FONTS, FONT_SIZES, BORDER_RADIUS } from '../../constants';

const Button = ({
  title,
  onPress,
  variant = 'primary',
  size = 'large',
  disabled = false,
  loading = false,
  style,
  textStyle,
  ...props
}) => {
  const getButtonStyle = () => {
    const baseStyle = [styles.button];
    
    if (size === 'small') {
      baseStyle.push(styles.smallButton);
    } else if (size === 'medium') {
      baseStyle.push(styles.mediumButton);
    } else {
      baseStyle.push(styles.largeButton);
    }

    if (variant === 'primary') {
      baseStyle.push(styles.primaryButton);
    } else if (variant === 'secondary') {
      baseStyle.push(styles.secondaryButton);
    } else if (variant === 'outline') {
      baseStyle.push(styles.outlineButton);
    }

    if (disabled) {
      baseStyle.push(styles.disabledButton);
    }

    return baseStyle;
  };

  const getTextStyle = () => {
    const baseStyle = [styles.buttonText];
    
    if (size === 'small') {
      baseStyle.push(styles.smallButtonText);
    } else if (size === 'medium') {
      baseStyle.push(styles.mediumButtonText);
    }

    if (variant === 'outline') {
      baseStyle.push(styles.outlineButtonText);
    }

    if (disabled) {
      baseStyle.push(styles.disabledButtonText);
    }

    return baseStyle;
  };

  return (
    <TouchableOpacity
      style={[getButtonStyle(), style]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'outline' ? COLORS.primary : COLORS.white} />
      ) : (
        <Text style={[getTextStyle(), textStyle]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BORDER_RADIUS.lg,
  },

  largeButton: {
    height: 60,
    paddingHorizontal: 28,
  },

  mediumButton: {
    height: 50,
    paddingHorizontal: 24,
  },

  smallButton: {
    height: 40,
    paddingHorizontal: 20,
  },

  primaryButton: {
    backgroundColor: '#028650',
    shadowColor: 'rgba(48, 178, 48, 0.24)',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 1,
    shadowRadius: 23,
    elevation: 8,
  },

  secondaryButton: {
    backgroundColor: COLORS.primaryDark,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.24,
    shadowRadius: 23,
    elevation: 8,
  },

  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: COLORS.primary,
  },

  disabledButton: {
    backgroundColor: COLORS.lightGray,
    shadowOpacity: 0,
    elevation: 0,
  },

  buttonText: {
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZES.lg,
    color: COLORS.white,
    textTransform: 'capitalize',
    letterSpacing: 1.08,
  },

  mediumButtonText: {
    fontSize: FONT_SIZES.md,
  },

  smallButtonText: {
    fontSize: FONT_SIZES.sm,
  },

  outlineButtonText: {
    color: COLORS.primary,
  },

  disabledButtonText: {
    color: COLORS.gray,
  },
});

export default Button;
