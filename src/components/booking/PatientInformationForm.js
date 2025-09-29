import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { COLORS, FONTS, FONT_SIZES, SPACING } from '../../constants';
import { Button, Input, DatePicker, TimePicker } from '../ui';
import { useFormValidation, useLeadTracking } from '../../hooks';

const PatientInformationForm = ({ onNext, onBack, contactMethod, initialValues: propInitialValues }) => {
  const { trackFormInteraction } = useLeadTracking();
  
  const initialValues = {
    parentName: propInitialValues?.parentName || '',
    parentPhone: propInitialValues?.parentPhone || '',
    parentEmail: propInitialValues?.parentEmail || '',
    childName: propInitialValues?.childName || '',
    childAge: propInitialValues?.childAge || '',
    medicalCondition: propInitialValues?.medicalCondition || '',
    preferredDate: propInitialValues?.preferredDate || null,
    preferredTime: propInitialValues?.preferredTime || null,
    additionalNotes: propInitialValues?.additionalNotes || '',
  };

  const validationRules = {
    parentName: {
      required: true,
      requiredMessage: 'Parent name is required',
      minLength: 2,
      minLengthMessage: 'Name must be at least 2 characters',
    },
    parentPhone: {
      required: true,
      requiredMessage: 'Phone number is required',
      pattern: /^[0-9]{10}$/,
      patternMessage: 'Please enter a valid 10-digit phone number',
    },
    parentEmail: {
      required: false,
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      patternMessage: 'Please enter a valid email address',
    },
    childName: {
      required: true,
      requiredMessage: 'Child name is required',
      minLength: 2,
      minLengthMessage: 'Child name must be at least 2 characters',
    },
    childAge: {
      required: true,
      requiredMessage: 'Child age is required',
      pattern: /^[0-9]+$/,
      patternMessage: 'Please enter a valid age',
    },
    medicalCondition: {
      required: true,
      requiredMessage: 'Please describe the medical condition',
      minLength: 10,
      minLengthMessage: 'Please provide more details about the condition',
    },
  };

  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateForm,
    isValid,
  } = useFormValidation(initialValues, validationRules);

  // Debug logging
  useEffect(() => {
    console.log('Form validation state changed:');
    console.log('Values:', values);
    console.log('Errors:', errors);
    console.log('IsValid:', isValid);
  }, [values, errors, isValid]);

  const handleNext = async () => {
    console.log('handleNext called');
    console.log('Form values:', values);
    console.log('Form errors:', errors);
    console.log('Form isValid:', isValid);
    
    const isFormValid = validateForm();
    console.log('validateForm result:', isFormValid);
    
    if (isFormValid) {
      const formData = {
        parentName: values.parentName,
        parentPhone: values.parentPhone,
        parentEmail: values.parentEmail,
        childName: values.childName,
        childAge: values.childAge,
        medicalCondition: values.medicalCondition,
        preferredDate: values.preferredDate?.toISOString(),
        preferredTime: values.preferredTime?.toISOString(),
        additionalNotes: values.additionalNotes,
        contactMethod,
      };
      
      console.log('Submitting form data:', formData);
      
      await trackFormInteraction('patient_info_form', 'form_submit', 'submit', formData);
      
      onNext({
        ...values,
        contactMethod,
      });
    } else {
      console.log('Form validation failed');
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Patient Information</Text>
        <Text style={styles.subtitle}>
          Please provide details about your child and the medical concern
        </Text>
        <Text style={[styles.validationStatus, { color: isValid ? COLORS.success : COLORS.danger }]}>
          Form Status: {isValid ? 'Valid ✓' : 'Invalid ✗'}
        </Text>
      </View>

      <View style={styles.formContainer}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Parent/Guardian Information</Text>
          
          <Input
            label="Full Name"
            placeholder="Enter your full name"
            value={values.parentName}
            onChangeText={(text) => {
              handleChange('parentName', text);
              trackFormInteraction('patient_info_form', 'parentName', 'change', text);
            }}
            onBlur={() => handleBlur('parentName')}
            error={touched.parentName && errors.parentName}
            style={styles.input}
          />
          
          <Input
            label="Phone Number"
            placeholder="Enter 10-digit phone number"
            value={values.parentPhone}
            onChangeText={(text) => {
              handleChange('parentPhone', text);
              trackFormInteraction('patient_info_form', 'parentPhone', 'change', text);
            }}
            onBlur={() => handleBlur('parentPhone')}
            error={touched.parentPhone && errors.parentPhone}
            keyboardType="phone-pad"
            maxLength={10}
            style={styles.input}
          />
          
          <Input
            label="Email Address"
            placeholder="Enter your email address"
            value={values.parentEmail}
            onChangeText={(text) => handleChange('parentEmail', text)}
            onBlur={() => handleBlur('parentEmail')}
            error={touched.parentEmail && errors.parentEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Child Information</Text>
          
          <Input
            label="Child's Name"
            placeholder="Enter child's full name"
            value={values.childName}
            onChangeText={(text) => handleChange('childName', text)}
            onBlur={() => handleBlur('childName')}
            error={touched.childName && errors.childName}
            style={styles.input}
          />
          
          <Input
            label="Child's Age"
            placeholder="Enter age in years"
            value={values.childAge}
            onChangeText={(text) => {
              handleChange('childAge', text);
              trackFormInteraction('patient_info_form', 'childAge', 'change', text);
            }}
            onBlur={() => handleBlur('childAge')}
            error={touched.childAge && errors.childAge}
            keyboardType="numeric"
            style={styles.input}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Medical Information</Text>
          
          <Input
            label="Medical Condition/Concern"
            placeholder="Describe the medical condition or concern"
            value={values.medicalCondition}
            onChangeText={(text) => handleChange('medicalCondition', text)}
            onBlur={() => handleBlur('medicalCondition')}
            error={touched.medicalCondition && errors.medicalCondition}
            multiline
            numberOfLines={4}
            style={styles.input}
          />
          
          <DatePicker
            label="Preferred Date (Optional)"
            placeholder="Select preferred date"
            value={values.preferredDate}
            onChange={(date) => {
              handleChange('preferredDate', date);
              trackFormInteraction('patient_info_form', 'preferredDate', 'change', date?.toISOString());
            }}
            error={touched.preferredDate && errors.preferredDate}
            style={styles.input}
          />
          
          <TimePicker
            label="Preferred Time (Optional)"
            placeholder="Select preferred time"
            value={values.preferredTime}
            onChange={(time) => {
              handleChange('preferredTime', time);
              trackFormInteraction('patient_info_form', 'preferredTime', 'change', time?.toISOString());
            }}
            error={touched.preferredTime && errors.preferredTime}
            style={styles.input}
          />
          
          <Input
            label="Additional Notes"
            placeholder="Any additional information or special requests"
            value={values.additionalNotes}
            onChangeText={(text) => handleChange('additionalNotes', text)}
            onBlur={() => handleBlur('additionalNotes')}
            multiline
            numberOfLines={3}
            style={styles.input}
          />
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
          title="Continue"
          onPress={handleNext}
          variant="primary"
          disabled={!isValid}
          style={styles.nextButton}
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
  
  validationStatus: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.medium,
    textAlign: 'center',
    marginTop: SPACING.sm,
  },
  
  formContainer: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xl,
  },
  
  section: {
    marginBottom: SPACING.xl,
  },
  
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.lg,
    paddingBottom: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  
  input: {
    marginBottom: SPACING.md,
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
  
  nextButton: {
    flex: 1,
    marginLeft: SPACING.md,
  },
});

export default PatientInformationForm;
