import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { COLORS, FONTS, FONT_SIZES, SPACING } from '../../constants';

const ThreeStepGuide = () => {
  const steps = [
        {
          id: 1,
          title: 'Call Us 24/7 To Schedule A Pediatrician Home Visit',
          description: 'You can directly call or WhatsApp us anytime to book a pediatrician to visit your home at your desired time.',
          icon: require('../../assets/images/group11030.png'),
          backgroundColor: '#028650',
        },
        {
          id: 2,
          title: 'Share Your Location & Doctor Will Reach In 30 Mins',
          description: 'Share your correct home address and contact info, and our pediatrician will reach you after 30 minutes of booking.',
          icon: require('../../assets/images/location.png'),
          backgroundColor: '#004984',
        },
        {
          id: 3,
          title: 'Give Your Child Quality Pediatric Care',
          description: 'After the appointment confirmation, our pediatrician will arrive to provide your child with excellent medical care.',
          icon: require('../../assets/images/group11021.png'),
          backgroundColor: '#028650',
        },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Book A Pediatrician at Home in 3 Simple Steps</Text>
        <Text style={styles.subtitle}>
          Avoid the waiting rooms of crowded hospitals and give your little one the luxury of being cured with the best pediatricians in Dubai at your home. Follow these three quick and easy steps to book a pediatrician's visit at home.
        </Text>
      </View>

      <View style={styles.stepsContainer}>
        {steps.map((step, index) => (
          <View key={step.id} style={styles.stepCard}>
            <View style={styles.stepIconContainer}>
              <View style={[styles.iconBackground, { backgroundColor: step.backgroundColor }]}>
                <Image source={step.icon} style={styles.stepIcon} resizeMode="contain" />
              </View>
            </View>
            
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>{step.title}</Text>
              <Text style={styles.stepDescription}>{step.description}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    paddingVertical: SPACING.xxl,
    paddingHorizontal: SPACING.xl,
  },
  
  header: {
    alignItems: 'center',
    marginBottom: SPACING.xxl,
  },
  
  title: {
    fontSize: FONT_SIZES.xxl,
    fontFamily: FONTS.bold,
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: SPACING.lg,
    lineHeight: 32,
  },
  
  subtitle: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 800,
  },
  
  stepsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: SPACING.lg,
  },
  
  stepCard: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: SPACING.sm,
  },
  
  stepIconContainer: {
    marginBottom: SPACING.lg,
    zIndex: 5,
  },
  
  iconBackground: {
    width: 100,
    height: 101,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
    zIndex: 10,
  },
  
  stepIcon: {
    width: 50,
    height: 50,
    zIndex: 15,
  },
  
  stepContent: {
    alignItems: 'center',
    maxWidth: 320,
  },
  
  stepTitle: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.semiBold,
    color: '#028650',
    textAlign: 'center',
    marginBottom: SPACING.md,
    lineHeight: 24,
    textTransform: 'capitalize',
  },
  
  stepDescription: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.regular,
    color: '#263238',
    textAlign: 'center',
    lineHeight: 24,
  },
});

export default ThreeStepGuide;
