import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import {
  StepIndicator,
  ContactMethodSelection,
  PatientInformationForm,
  AppointmentConfirmation,
} from '../components';
import { COLORS } from '../constants';
import { useLeadTracking } from '../hooks';
import { apiService } from '../services';

const BookingScreen = ({ onBack }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingData, setBookingData] = useState({});
  const { trackButtonClick, trackFormInteraction } = useLeadTracking();

  const handleNext = async (data) => {
    await trackButtonClick(`booking_step_${currentStep}_next`);
    
    if (currentStep === 1) {
      setBookingData({ ...bookingData, contactMethod: data });
      setCurrentStep(2);
    } else if (currentStep === 2) {
      setBookingData({ ...bookingData, ...data });
      setCurrentStep(3);
    }
  };

  const handleBack = async () => {
    await trackButtonClick(`booking_step_${currentStep}_back`);
    
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      onBack();
    }
  };

  const handleEdit = async (section) => {
    await trackButtonClick(`booking_edit_${section}`);
    
    if (section === 'contact') {
      setCurrentStep(1);
    } else if (section === 'parent' || section === 'child' || section === 'medical') {
      setCurrentStep(2);
    }
  };

  const handleConfirm = async (data) => {
    try {
      console.log('Booking confirmation started with data:', data);
      
      const completeBookingData = {
        parentName: data.parentName,
        parentPhone: data.parentPhone,
        parentEmail: data.parentEmail,
        childName: data.childName,
        childAge: data.childAge,
        medicalCondition: data.medicalCondition,
        preferredDate: data.preferredDate?.toISOString(),
        preferredTime: data.preferredTime?.toISOString(),
        additionalNotes: data.additionalNotes,
        contactMethod: data.contactMethod,
        bookingCompleted: true,
        bookingTimestamp: new Date().toISOString(),
      };
      
      console.log('Complete booking data prepared:', completeBookingData);
      
      await trackFormInteraction('booking_confirmation', 'booking_completed', 'submit', completeBookingData);
      console.log('Form interaction tracked');
      
      // Also track as a button click for analytics dashboard
      await trackButtonClick('booking_completed', {
        formData: completeBookingData,
        page_url: 'booking_confirmation'
      });
      console.log('Button click tracked');
      
      const response = await apiService.submitBookingForm(data);
      
      if (response.success) {
        Alert.alert(
          'Booking Confirmed!',
          'Your appointment request has been submitted successfully. Our team will contact you within 2 hours to confirm the details.',
          [
            {
              text: 'OK',
              onPress: () => {
                onBack();
              },
            },
          ]
        );
      } else {
        throw new Error(response.message || 'Failed to submit booking');
      }
    } catch (error) {
      console.error('Booking submission error:', error);
      Alert.alert(
        'Booking Error',
        'There was an error submitting your booking. Please try again or call us directly.',
        [
          { text: 'Try Again', style: 'default' },
          { text: 'Cancel', style: 'cancel' },
        ]
      );
    }
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <ContactMethodSelection
            onNext={handleNext}
            onBack={handleBack}
          />
        );
      case 2:
        return (
          <PatientInformationForm
            onNext={handleNext}
            onBack={handleBack}
            contactMethod={bookingData.contactMethod}
            initialValues={bookingData}
          />
        );
      case 3:
        return (
          <AppointmentConfirmation
            bookingData={bookingData}
            onConfirm={handleConfirm}
            onBack={handleBack}
            onEdit={handleEdit}
          />
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <StepIndicator currentStep={currentStep} totalSteps={3} />
      <View style={styles.content}>
        {renderCurrentStep()}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  
  content: {
    flex: 1,
  },
});

export default BookingScreen;
