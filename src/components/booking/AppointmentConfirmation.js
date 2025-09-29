import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { COLORS, FONTS, FONT_SIZES, SPACING } from '../../constants';
import { Button } from '../ui';

const AppointmentConfirmation = ({ bookingData, onConfirm, onBack, onEdit }) => {
  const formatContactMethod = (method) => {
    switch (method) {
      case 'whatsapp':
        return 'WhatsApp';
      case 'phone':
        return 'Phone Call';
      case 'email':
        return 'Email';
      default:
        return method;
    }
  };

  const handleConfirm = () => {
    onConfirm(bookingData);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Confirm Your Appointment</Text>
        <Text style={styles.subtitle}>
          Please review your information before confirming the booking
        </Text>
      </View>

      <View style={styles.confirmationContainer}>
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Contact Method</Text>
            <TouchableOpacity onPress={() => onEdit('contact')} style={styles.editButton}>
              <Text style={styles.editButtonText}>Edit</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Preferred Contact:</Text>
            <Text style={styles.infoValue}>{formatContactMethod(bookingData.contactMethod)}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Parent/Guardian Information</Text>
            <TouchableOpacity onPress={() => onEdit('parent')} style={styles.editButton}>
              <Text style={styles.editButtonText}>Edit</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Name:</Text>
            <Text style={styles.infoValue}>{bookingData.parentName}</Text>
            
            <Text style={styles.infoLabel}>Phone:</Text>
            <Text style={styles.infoValue}>{bookingData.parentPhone}</Text>
            
            <Text style={styles.infoLabel}>Email:</Text>
            <Text style={styles.infoValue}>{bookingData.parentEmail}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Child Information</Text>
            <TouchableOpacity onPress={() => onEdit('child')} style={styles.editButton}>
              <Text style={styles.editButtonText}>Edit</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Child's Name:</Text>
            <Text style={styles.infoValue}>{bookingData.childName}</Text>
            
            <Text style={styles.infoLabel}>Age:</Text>
            <Text style={styles.infoValue}>{bookingData.childAge} years old</Text>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Medical Information</Text>
            <TouchableOpacity onPress={() => onEdit('medical')} style={styles.editButton}>
              <Text style={styles.editButtonText}>Edit</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Medical Condition:</Text>
            <Text style={styles.infoValue}>{bookingData.medicalCondition}</Text>
            
                {bookingData.preferredDate && (
                  <>
                    <Text style={styles.infoLabel}>Preferred Date:</Text>
                    <Text style={styles.infoValue}>
                      {new Date(bookingData.preferredDate).toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric'
                      })}
                    </Text>
                  </>
                )}

                {bookingData.preferredTime && (
                  <>
                    <Text style={styles.infoLabel}>Preferred Time:</Text>
                    <Text style={styles.infoValue}>
                      {new Date(bookingData.preferredTime).toLocaleTimeString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit',
                        hour12: true
                      })}
                    </Text>
                  </>
                )}
            
            {bookingData.additionalNotes && (
              <>
                <Text style={styles.infoLabel}>Additional Notes:</Text>
                <Text style={styles.infoValue}>{bookingData.additionalNotes}</Text>
              </>
            )}
          </View>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Booking Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Service:</Text>
            <Text style={styles.summaryValue}>Pediatric Home Visit</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Estimated Duration:</Text>
            <Text style={styles.summaryValue}>45-60 minutes</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Next Steps:</Text>
            <Text style={styles.summaryValue}>
              Our team will contact you within 2 hours to confirm the appointment details and schedule.
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Back"
          onPress={onBack}
          variant="outline"
          style={styles.backButton}
        />
        
        <Button
          title="Confirm Booking"
          onPress={handleConfirm}
          variant="primary"
          style={styles.confirmButton}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  
  header: {
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.lg,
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
  
  confirmationContainer: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xl,
  },
  
  section: {
    marginBottom: SPACING.xl,
  },
  
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
  },
  
  editButton: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  
  editButtonText: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.medium,
    color: COLORS.primary,
  },
  
  infoCard: {
    backgroundColor: COLORS.background,
    borderRadius: 12,
    padding: SPACING.lg,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  
  infoLabel: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.medium,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
    marginTop: SPACING.sm,
  },
  
  infoValue: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.regular,
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
    lineHeight: 22,
  },
  
  summaryCard: {
    backgroundColor: COLORS.secondary,
    borderRadius: 15,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  
  summaryTitle: {
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
  
  summaryRow: {
    flexDirection: 'row',
    marginBottom: SPACING.sm,
  },
  
  summaryLabel: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.medium,
    color: COLORS.textSecondary,
    flex: 1,
  },
  
  summaryValue: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.regular,
    color: COLORS.textPrimary,
    flex: 2,
    lineHeight: 20,
  },
  
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.lg,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGray,
  },
  
  backButton: {
    flex: 1,
    marginRight: SPACING.md,
  },
  
  confirmButton: {
    flex: 1,
    marginLeft: SPACING.md,
  },
});

export default AppointmentConfirmation;
