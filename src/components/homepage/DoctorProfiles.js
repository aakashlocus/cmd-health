import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { COLORS, FONTS, FONT_SIZES, SPACING } from '../../constants';

const DoctorProfiles = () => {
  const doctors = [
    {
      id: 1,
      name: 'Dr. Sarah Ahmed',
      specialty: 'Pediatrician',
      experience: '15+ years',
      image: 'https://via.placeholder.com/150x150/028650/FFFFFF?text=SA',
      rating: 4.9,
      patients: '500+',
      languages: ['English', 'Arabic'],
    },
    {
      id: 2,
      name: 'Dr. Mohammed Hassan',
      specialty: 'Pediatric Specialist',
      experience: '12+ years',
      image: 'https://via.placeholder.com/150x150/004984/FFFFFF?text=MH',
      rating: 4.8,
      patients: '400+',
      languages: ['English', 'Arabic', 'Urdu'],
    },
    {
      id: 3,
      name: 'Dr. Fatima Al-Zahra',
      specialty: 'Child Development',
      experience: '10+ years',
      image: 'https://via.placeholder.com/150x150/028650/FFFFFF?text=FA',
      rating: 4.9,
      patients: '350+',
      languages: ['English', 'Arabic'],
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Meet Our Expert Pediatricians</Text>
        <Text style={styles.subtitle}>
          Board-certified doctors dedicated to your child's health and wellbeing
        </Text>
      </View>
      
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {doctors.map((doctor) => (
          <View key={doctor.id} style={styles.doctorCard}>
            <View style={styles.imageContainer}>
              <Image source={{ uri: doctor.image }} style={styles.doctorImage} />
              <View style={styles.ratingBadge}>
                <Text style={styles.ratingText}>⭐ {doctor.rating}</Text>
              </View>
            </View>
            
            <View style={styles.doctorInfo}>
              <Text style={styles.doctorName}>{doctor.name}</Text>
              <Text style={styles.doctorSpecialty}>{doctor.specialty}</Text>
              <Text style={styles.doctorExperience}>{doctor.experience} experience</Text>
              
              <View style={styles.statsRow}>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>{doctor.patients}</Text>
                  <Text style={styles.statLabel}>Patients</Text>
                </View>
              </View>
              
              <View style={styles.languagesContainer}>
                <Text style={styles.languagesLabel}>Languages:</Text>
                <Text style={styles.languagesText}>
                  {doctor.languages.join(', ')}
                </Text>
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
    backgroundColor: COLORS.white,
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
  
  doctorCard: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: SPACING.lg,
    marginRight: SPACING.md,
    width: 280,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  
  imageContainer: {
    alignItems: 'center',
    marginBottom: SPACING.md,
    position: 'relative',
  },
  
  doctorImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: COLORS.primary,
  },
  
  ratingBadge: {
    position: 'absolute',
    top: -5,
    right: 20,
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 10,
  },
  
  ratingText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.xs,
    fontFamily: FONTS.medium,
  },
  
  doctorInfo: {
    alignItems: 'center',
  },
  
  doctorName: {
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
    textAlign: 'center',
  },
  
  doctorSpecialty: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.medium,
    color: COLORS.primary,
    marginBottom: SPACING.xs,
    textAlign: 'center',
  },
  
  doctorExperience: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
  
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  
  statItem: {
    alignItems: 'center',
  },
  
  statNumber: {
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.bold,
    color: COLORS.primary,
  },
  
  statLabel: {
    fontSize: FONT_SIZES.xs,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
  },
  
  languagesContainer: {
    alignItems: 'center',
  },
  
  languagesLabel: {
    fontSize: FONT_SIZES.xs,
    fontFamily: FONTS.medium,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  
  languagesText: {
    fontSize: FONT_SIZES.xs,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});

export default DoctorProfiles;
