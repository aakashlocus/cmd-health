import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import { COLORS, FONTS, FONT_SIZES, SPACING } from '../../constants';

const SuccessStories = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Ahmed',
      location: 'Dubai Marina',
      rating: 5,
      comment: 'Amazing service! The doctor arrived within 30 minutes and provided excellent care for my 2-year-old. Highly recommended!',
      avatar: require('../../assets/images/avatar1.png'),
    },
    {
      id: 2,
      name: 'Mohammed Al-Rashid',
      location: 'Jumeirah',
      rating: 5,
      comment: 'Professional and caring pediatrician. My daughter felt comfortable throughout the visit. Thank you for the wonderful service.',
      avatar: require('../../assets/images/avatar2.png'),
    },
    {
      id: 3,
      name: 'Emily Johnson',
      location: 'Downtown Dubai',
      rating: 5,
      comment: 'Convenient and reliable service. The doctor was knowledgeable and explained everything clearly. Will definitely use again.',
      avatar: require('../../assets/images/avatar3.png'),
    },
    {
      id: 4,
      name: 'Ahmed Hassan',
      location: 'Palm Jumeirah',
      rating: 5,
      comment: 'Outstanding service! The pediatrician was gentle with my baby and provided comprehensive care. Very satisfied!',
      avatar: require('../../assets/images/avatar4.png'),
    },
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Text key={index} style={styles.star}>
        {index < rating ? '★' : '☆'}
      </Text>
    ));
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Our Clients Success Stories</Text>
        <Text style={styles.subtitle}>
          Read what our satisfied parents have to say about our pediatric home visit services
        </Text>
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.testimonialsContainer}
      >
        {testimonials.map((testimonial) => (
          <View key={testimonial.id} style={styles.testimonialCard}>
            <View style={styles.testimonialHeader}>
              <Image source={testimonial.avatar} style={styles.avatar} />
              <View style={styles.userInfo}>
                <Text style={styles.userName}>{testimonial.name}</Text>
                <Text style={styles.userLocation}>{testimonial.location}</Text>
              </View>
            </View>
            
            <View style={styles.ratingContainer}>
              {renderStars(testimonial.rating)}
            </View>
            
            <Text style={styles.comment}>{testimonial.comment}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F8F9FA',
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
  
  testimonialsContainer: {
    paddingHorizontal: SPACING.lg,
  },
  
  testimonialCard: {
    width: 300,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: SPACING.lg,
    marginRight: SPACING.lg,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  
  testimonialHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: SPACING.md,
  },
  
  userInfo: {
    flex: 1,
  },
  
  userName: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  
  userLocation: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
  },
  
  ratingContainer: {
    flexDirection: 'row',
    marginBottom: SPACING.md,
  },
  
  star: {
    fontSize: 16,
    color: '#FFD700',
    marginRight: 2,
  },
  
  comment: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    lineHeight: 20,
    fontStyle: 'italic',
  },
});

export default SuccessStories;
