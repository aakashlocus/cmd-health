import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { COLORS, FONTS, FONT_SIZES, SPACING } from '../../constants';
import { useLeadTracking } from '../../hooks';

const RequestCallback = () => {
  const [formData, setFormData] = useState({
    name: '',
    mobileNumber: '',
    email: '',
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const { trackFormInteraction, trackButtonClick } = useLeadTracking();

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.mobileNumber.trim()) {
      newErrors.mobileNumber = 'Mobile number is required';
    } else if (!/^[0-9]{10}$/.test(formData.mobileNumber)) {
      newErrors.mobileNumber = 'Please enter a valid 10-digit mobile number';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    trackFormInteraction('callback_request_form', field, 'change', value);
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleRequestCallback = async () => {
    if (validateForm()) {
      setIsLoading(true);
      
      const leadData = {
        name: formData.name,
        mobileNumber: formData.mobileNumber,
        email: formData.email,
        requestType: 'callback',
        timestamp: new Date().toISOString(),
        source: 'homepage_callback_section',
        status: 'new_lead',
      };

      try {
        // Track form submission
        await trackFormInteraction('callback_request_form', 'form_submit', 'submit', leadData);
        
        // Track as button click for analytics dashboard
        await trackButtonClick('callback_request_submitted', {
          formData: leadData,
          page_url: 'homepage_callback_section',
          leadType: 'callback_request'
        });

        // Simulate API call
        setTimeout(() => {
          setIsLoading(false);
          Alert.alert(
            'Callback Request Submitted!',
            `Thank you ${formData.name}! We will call you back within 30 minutes at ${formData.mobileNumber}.`,
            [{ text: 'OK', onPress: () => {
              // Reset form
              setFormData({
                name: '',
                mobileNumber: '',
                email: '',
              });
              setErrors({});
            }}]
          );
        }, 1000);
      } catch (error) {
        setIsLoading(false);
        Alert.alert('Error', 'Failed to submit callback request. Please try again.');
      }
    }
  };

  const isFormValid = () => {
    return formData.name.trim() && 
           formData.mobileNumber.trim() && 
           formData.email.trim() &&
           Object.keys(errors).length === 0;
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Request a Callback</Text>
        <Text style={styles.subtitle}>
          Fill out the form below and we'll call you back within 30 minutes
        </Text>
        
        <View style={styles.formContainer}>
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Full Name *</Text>
            <TextInput
              style={[styles.input, errors.name && styles.inputError]}
              placeholder="Enter your full name"
              value={formData.name}
              onChangeText={(text) => handleInputChange('name', text)}
              placeholderTextColor={COLORS.textLight}
            />
            {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
          </View>

          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Mobile Number *</Text>
            <TextInput
              style={[styles.input, errors.mobileNumber && styles.inputError]}
              placeholder="Enter 10-digit mobile number"
              value={formData.mobileNumber}
              onChangeText={(text) => handleInputChange('mobileNumber', text)}
              keyboardType="phone-pad"
              maxLength={10}
              placeholderTextColor={COLORS.textLight}
            />
            {errors.mobileNumber && <Text style={styles.errorText}>{errors.mobileNumber}</Text>}
          </View>

          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Email ID *</Text>
            <TextInput
              style={[styles.input, errors.email && styles.inputError]}
              placeholder="Enter your email address"
              value={formData.email}
              onChangeText={(text) => handleInputChange('email', text)}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor={COLORS.textLight}
            />
            {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
          </View>

          <TouchableOpacity
            style={[styles.button, (!isFormValid() || isLoading) && styles.buttonDisabled]}
            onPress={handleRequestCallback}
            disabled={!isFormValid() || isLoading}
          >
            <Text style={styles.buttonText}>
              {isLoading ? 'Submitting...' : 'Request Callback'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.primary,
    marginVertical: SPACING.lg,
    marginHorizontal: SPACING.lg,
    borderRadius: 15,
    paddingVertical: SPACING.xxl,
    paddingHorizontal: SPACING.xl,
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
  },
  
  title: {
    fontSize: FONT_SIZES.xxxl,
    fontFamily: FONTS.bold,
    color: COLORS.white,
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
  
  subtitle: {
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.regular,
    color: COLORS.white,
    textAlign: 'center',
    marginBottom: SPACING.xxl,
    lineHeight: 24,
    opacity: 0.9,
  },
  
  formContainer: {
    width: '100%',
    maxWidth: 400,
  },
  
  inputWrapper: {
    marginBottom: SPACING.lg,
  },
  
  label: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.medium,
    color: COLORS.white,
    marginBottom: SPACING.xs,
  },
  
  input: {
    borderWidth: 2,
    borderColor: COLORS.white,
    borderRadius: 25,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.lg,
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.regular,
    color: COLORS.textPrimary,
    backgroundColor: COLORS.white,
    textAlign: 'center',
  },
  
  inputError: {
    borderColor: '#ff4444',
  },
  
  errorText: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.regular,
    color: '#ff4444',
    marginTop: SPACING.xs,
    textAlign: 'center',
  },
  
  button: {
    backgroundColor: COLORS.white,
    borderRadius: 25,
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.xxl,
    alignItems: 'center',
    marginTop: SPACING.lg,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 6,
  },
  
  buttonDisabled: {
    opacity: 0.6,
  },
  
  buttonText: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.semiBold,
  },
});

export default RequestCallback;