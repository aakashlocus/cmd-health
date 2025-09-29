import React from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity } from 'react-native';
import { COLORS, FONTS, FONT_SIZES, SPACING } from '../../constants';

const ServiceHighlights = ({ onBookNowPress }) => {
  const benefitsText = "24/7 Availability – Doctors available round the clock, including weekends and holidays. Faster Access – Pediatricians typically reach within 30–60 minutes, depending on location. Trusted DHA-Certified Doctors – Licensed professionals with pediatric expertise. Comfort of Home – No stress of travel, queues, or crowded waiting rooms. Comprehensive Care – From fever & infections to routine check-ups and follow-up care.";

  return (
    <View style={styles.container}>
      <View style={styles.contentWrapper}>
        <View style={styles.imageContainer}>
          <ImageBackground
            source={require('../../assets/images/service-highlights-bg.jpg')}
            style={styles.backgroundImage}
            resizeMode="cover"
          />
        </View>
        
        <View style={styles.contentContainer}>
          <View style={styles.textContainer}>
            <Text style={styles.title}>Why Choose Our Pediatric Home Visits?</Text>
            <Text style={styles.benefitsText}>{benefitsText}</Text>
          </View>
          
          <TouchableOpacity 
            style={styles.whatsappButton}
            onPress={onBookNowPress}
            activeOpacity={0.8}
          >
            <View style={styles.buttonContent}>
              <Text style={styles.whatsappIcon}>💬</Text>
              <Text style={styles.buttonText}>Book Now</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.primaryDark,
    paddingVertical: SPACING.xxl,
    paddingHorizontal: SPACING.xl,
  },
  
  contentWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 400,
  },
  
  imageContainer: {
    flex: 1,
    height: 400,
    marginRight: SPACING.xl,
    borderRadius: 32,
    overflow: 'hidden',
  },
  
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  
  contentContainer: {
    flex: 1,
    paddingLeft: SPACING.lg,
  },
  
  textContainer: {
    marginBottom: SPACING.xl,
  },
  
  title: {
    fontSize: FONT_SIZES.xxl,
    fontFamily: FONTS.bold,
    color: COLORS.white,
    marginBottom: SPACING.lg,
    lineHeight: 40,
  },
  
  benefitsText: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.regular,
    color: COLORS.white,
    lineHeight: 24,
    opacity: 0.9,
  },
  
  whatsappButton: {
    backgroundColor: '#028650',
    borderRadius: 15,
    paddingHorizontal: 28,
    paddingVertical: 16,
    shadowColor: 'rgba(65, 132, 247, 0.24)',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 1,
    shadowRadius: 23,
    elevation: 8,
    alignSelf: 'flex-start',
  },
  
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  whatsappIcon: {
    fontSize: 20,
    marginRight: SPACING.sm,
  },
  
  buttonText: {
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.semiBold,
    color: COLORS.white,
  },
});

export default ServiceHighlights;
