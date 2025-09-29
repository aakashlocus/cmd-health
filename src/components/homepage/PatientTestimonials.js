import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { COLORS, FONTS, FONT_SIZES, SPACING } from '../../constants';

const PatientTestimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Aisha Al-Rashid',
      location: 'Dubai',
      rating: 5,
      text: 'Dr. Sarah was amazing with my 3-year-old daughter. The home visit was so convenient and my daughter felt comfortable in her own environment. Highly recommended!',
      childAge: '3 years old',
    },
    {
      id: 2,
      name: 'Ahmed Hassan',
      location: 'Abu Dhabi',
      rating: 5,
      text: 'Excellent service! The doctor was professional, thorough, and made my son feel at ease. The convenience of home visits is unmatched.',
      childAge: '7 years old',
    },
    {
      id: 3,
      name: 'Fatima Mohammed',
      location: 'Sharjah',
      rating: 5,
      text: 'Outstanding care for my newborn. The pediatrician was gentle, knowledgeable, and provided excellent guidance for new parents like us.',
      childAge: '6 months old',
    },
    {
      id: 4,
      name: 'Omar Al-Zahra',
      location: 'Ajman',
      rating: 5,
      text: 'Professional, caring, and efficient. The home visit saved us so much time and stress. My daughter actually looks forward to her checkups now!',
      childAge: '5 years old',
    },
  ];

  const renderStars = (rating) => {
    return '⭐'.repeat(rating);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>What Parents Say</Text>
        <Text style={styles.subtitle}>
          Real experiences from families who trust us with their children's health
        </Text>
      </View>
      
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {testimonials.map((testimonial) => (
          <View key={testimonial.id} style={styles.testimonialCard}>
            <View style={styles.ratingContainer}>
              <Text style={styles.stars}>{renderStars(testimonial.rating)}</Text>
            </View>
            
            <Text style={styles.testimonialText}>
              "{testimonial.text}"
            </Text>
            
            <View style={styles.testimonialFooter}>
              <View style={styles.patientInfo}>
                <Text style={styles.patientName}>{testimonial.name}</Text>
                <Text style={styles.patientLocation}>{testimonial.location}</Text>
                <Text style={styles.childAge}>Child: {testimonial.childAge}</Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    paddingVertical: SPACING.xxl,
  },
  
  header: {
    paddingHorizontal: SPACING.xl,
    marginBottom: SPACING.xl,
    alignItems: 'center',
  },
  
  title: {
    fontSize: FONT_SIZES.xxl,
    fontFamily: FONTS.bold,
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: SPACING.md,
    lineHeight: 32,
  },
  
  subtitle: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  
  scrollContent: {
    paddingHorizontal: SPACING.lg,
  },
  
  testimonialCard: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: SPACING.lg,
    marginRight: SPACING.md,
    width: 300,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  
  ratingContainer: {
    marginBottom: SPACING.md,
  },
  
  stars: {
    fontSize: FONT_SIZES.md,
  },
  
  testimonialText: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.regular,
    color: COLORS.textPrimary,
    lineHeight: 22,
    marginBottom: SPACING.lg,
    fontStyle: 'italic',
  },
  
  testimonialFooter: {
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGray,
    paddingTop: SPACING.md,
  },
  
  patientInfo: {
    alignItems: 'flex-start',
  },
  
  patientName: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  
  patientLocation: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  
  childAge: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.medium,
    color: COLORS.primary,
  },
});

export default PatientTestimonials;
