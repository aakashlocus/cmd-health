import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { COLORS, FONTS, FONT_SIZES, SPACING } from '../../constants';

const BenefitsSection = () => {
  const benefits = [
    {
      id: 1,
      title: 'Instant Appointment',
      description: 'Book a pediatrician at home in just a few clicks and get instant confirmation.',
      icon: require('../../assets/images/instant-appointment-icon.png'),
    },
    {
      id: 2,
      title: '24/7 Availability',
      description: 'Our pediatricians are available round the clock to provide medical care for your child.',
      icon: require('../../assets/images/24-7-icon.png'),
    },
    {
      id: 3,
      title: 'Expert Care',
      description: 'Get treatment from certified and experienced pediatricians at the comfort of your home.',
      icon: require('../../assets/images/expert-care-icon.png'),
    },
    {
      id: 4,
      title: 'Safe & Secure',
      description: 'All our doctors follow strict safety protocols and maintain the highest hygiene standards.',
      icon: require('../../assets/images/safe-secure-icon.png'),
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Benefits of Pediatrician at Home Service</Text>
        <Text style={styles.subtitle}>
          Experience the convenience and comfort of getting quality pediatric care right at your doorstep
        </Text>
      </View>

      <View style={styles.benefitsGrid}>
        {benefits.map((benefit) => (
          <View key={benefit.id} style={styles.benefitCard}>
            <View style={styles.iconContainer}>
              <Image source={benefit.icon} style={styles.benefitIcon} resizeMode="contain" />
            </View>
            <Text style={styles.benefitTitle}>{benefit.title}</Text>
            <Text style={styles.benefitDescription}>{benefit.description}</Text>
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
  
  benefitsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
  },
  
  benefitCard: {
    width: '48%',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    alignItems: 'center',
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#E8F5E8',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  
  benefitIcon: {
    width: 30,
    height: 30,
  },
  
  benefitTitle: {
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  
  benefitDescription: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default BenefitsSection;
