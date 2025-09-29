import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { COLORS, FONTS, FONT_SIZES, SPACING } from '../../constants';

const BookPediatrician = ({ onBookNow }) => {
  const features = [
    {
      id: 1,
      title: 'Qualified Pediatricians',
      description: 'All our doctors are licensed and experienced in pediatric care',
      icon: require('../../assets/images/group11030.png'),
    },
    {
      id: 2,
      title: 'Quick Response',
      description: 'We reach your home within 30 minutes of booking',
      icon: require('../../assets/images/location.png'),
    },
    {
      id: 3,
      title: '24/7 Availability',
      description: 'Round-the-clock service for your child\'s health needs',
      icon: require('../../assets/images/group11021.png'),
    }
  ];

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Book a pediatrician home visit in Dubai today.</Text>
        <Text style={styles.subtitle}>
          Your child deserves the best care without the stress of hospitals.
        </Text>

        <View style={styles.featuresContainer}>
          {features.map((feature) => (
            <View key={feature.id} style={styles.featureItem}>
              <View style={styles.featureIconContainer}>
                <Image source={feature.icon} style={styles.featureIcon} resizeMode="contain" />
              </View>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureDescription}>{feature.description}</Text>
              </View>
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.bookButton} onPress={onBookNow}>
          <Text style={styles.bookButtonText}>Book Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.primaryDark,
    marginVertical: SPACING.lg,
    marginHorizontal: SPACING.lg,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  
  content: {
    alignItems: 'center',
    paddingVertical: SPACING.xxxl,
    paddingHorizontal: SPACING.xl,
  },
  
  title: {
    fontSize: FONT_SIZES.xxxl,
    fontFamily: FONTS.bold,
    color: COLORS.white,
    textAlign: 'center',
    marginBottom: SPACING.lg,
    lineHeight: 40,
  },
  
  subtitle: {
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.regular,
    color: COLORS.white,
    textAlign: 'center',
    marginBottom: SPACING.xxxl,
    lineHeight: 24,
    maxWidth: 500,
    opacity: 0.9,
  },
  
  featuresContainer: {
    width: '100%',
    maxWidth: 600,
    marginBottom: SPACING.xxxl,
  },
  
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xl,
    padding: SPACING.lg,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  
  featureIconContainer: {
    width: 60,
    height: 60,
    marginRight: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 30,
  },
  
  featureIcon: {
    width: 35,
    height: 35,
    tintColor: COLORS.white,
  },
  
  featureContent: {
    flex: 1,
  },
  
  featureTitle: {
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.semiBold,
    color: COLORS.white,
    marginBottom: SPACING.xs,
  },
  
  featureDescription: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.regular,
    color: COLORS.white,
    lineHeight: 22,
    opacity: 0.9,
  },
  
  bookButton: {
    backgroundColor: COLORS.white,
    borderRadius: 30,
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.xxxl,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  
  bookButtonText: {
    color: COLORS.primaryDark,
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.semiBold,
  },
});

export default BookPediatrician;
