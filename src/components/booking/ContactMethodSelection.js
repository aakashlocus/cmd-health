import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, FONTS, FONT_SIZES, SPACING } from '../../constants';
import { Button } from '../ui';
import { useLeadTracking } from '../../hooks';

const ContactMethodSelection = ({ onNext, onBack }) => {
  const [selectedMethod, setSelectedMethod] = useState(null);
  const { trackButtonClick } = useLeadTracking();

  const contactMethods = [
    {
      id: 'whatsapp',
      title: 'WhatsApp',
      description: 'Quick and convenient messaging',
      icon: '💬',
      color: '#25D366',
    },
    {
      id: 'phone',
      title: 'Phone Call',
      description: 'Direct conversation with our team',
      icon: '📞',
      color: COLORS.primary,
    },
    {
      id: 'email',
      title: 'Email',
      description: 'Detailed information via email',
      icon: '📧',
      color: COLORS.primaryDark,
    },
  ];

  const handleMethodSelect = async (methodId) => {
    setSelectedMethod(methodId);
    await trackButtonClick(`contact_method_${methodId}_selected`);
  };

  const handleNext = async () => {
    if (selectedMethod) {
      await trackButtonClick('contact_method_next', {
        selectedMethod,
        page_url: 'booking_step_1'
      });
      onNext(selectedMethod);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>How would you like to be contacted?</Text>
        <Text style={styles.subtitle}>
          Choose your preferred method for scheduling and communication
        </Text>
      </View>

      <View style={styles.methodsContainer}>
        {contactMethods.map((method) => (
          <TouchableOpacity
            key={method.id}
            style={[
              styles.methodCard,
              selectedMethod === method.id && styles.methodCardSelected,
            ]}
            onPress={() => handleMethodSelect(method.id)}
            activeOpacity={0.7}
          >
            <View style={styles.methodContent}>
              <View style={[styles.iconContainer, { backgroundColor: method.color }]}>
                <Text style={styles.icon}>{method.icon}</Text>
              </View>
              
              <View style={styles.methodInfo}>
                <Text style={styles.methodTitle}>{method.title}</Text>
                <Text style={styles.methodDescription}>{method.description}</Text>
              </View>
              
              <View style={styles.radioContainer}>
                <View
                  style={[
                    styles.radioButton,
                    selectedMethod === method.id && styles.radioButtonSelected,
                  ]}
                >
                  {selectedMethod === method.id && (
                    <View style={styles.radioButtonInner} />
                  )}
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Back"
          onPress={onBack}
          variant="outline"
          style={styles.backButton}
        />
        
        <Button
          title="Next"
          onPress={handleNext}
          variant="primary"
          disabled={!selectedMethod}
          style={styles.nextButton}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.lg,
  },
  
  header: {
    marginBottom: SPACING.xxl,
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
  
  methodsContainer: {
    flex: 1,
    marginBottom: SPACING.xl,
  },
  
  methodCard: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    borderWidth: 2,
    borderColor: COLORS.lightGray,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  
  methodCardSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.secondary,
  },
  
  methodContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  
  icon: {
    fontSize: 24,
  },
  
  methodInfo: {
    flex: 1,
  },
  
  methodTitle: {
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  
  methodDescription: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  
  radioContainer: {
    marginLeft: SPACING.md,
  },
  
  radioButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.lightGray,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  radioButtonSelected: {
    borderColor: COLORS.primary,
  },
  
  radioButtonInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.primary,
  },
  
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: SPACING.lg,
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

export default ContactMethodSelection;
