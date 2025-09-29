import React from 'react';
import { View, Text, StyleSheet, ImageBackground } from 'react-native';
import { COLORS, FONTS, FONT_SIZES, SPACING, SCREEN_WIDTH } from '../../constants';
import { Button } from '../ui';

const HeroBanner = ({ onBookNowPress }) => {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('../../assets/images/hero-background.jpg')}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <View style={styles.overlay}>
          <View style={styles.content}>
            <Text style={styles.title}>
              Pediatrician Home Visit in Dubai – 24/7 Expert Child Care at Your Doorstep
            </Text>
            
            <Text style={styles.subtitle}>
              If your child is unwell, skip the hospital waiting rooms. Call My Doctor provides licensed pediatricians at home, 24/7 across Dubai—bringing expert care, comfort, and peace of mind directly to your family.
            </Text>
            
            <View style={styles.buttonContainer}>
              <Button
                title="Book a Pediatrician at Home"
                onPress={onBookNowPress}
                variant="primary"
                style={styles.primaryButton}
              />
            </View>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 600,
  },
  
  backgroundImage: {
    flex: 1,
    width: '100%',
  },
  
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xl,
  },
  
  content: {
    alignItems: 'center',
    maxWidth: 650,
  },
  
  title: {
    fontSize: FONT_SIZES.xxxl,
    fontFamily: FONTS.bold,
    color: COLORS.white,
    textAlign: 'center',
    marginBottom: SPACING.lg,
    lineHeight: 48,
  },
  
  subtitle: {
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.regular,
    color: COLORS.white,
    textAlign: 'center',
    marginBottom: SPACING.xxl,
    lineHeight: 28,
    opacity: 0.95,
  },
  
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
  },
  
  primaryButton: {
    backgroundColor: '#028650',
    borderRadius: 15,
    paddingHorizontal: 40,
    paddingVertical: 15,
    shadowColor: 'rgba(48, 178, 48, 0.24)',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 1,
    shadowRadius: 23,
    elevation: 8,
  },
});

export default HeroBanner;
