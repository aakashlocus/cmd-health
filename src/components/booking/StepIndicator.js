import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, FONTS, FONT_SIZES, SPACING } from '../../constants';

const StepIndicator = ({ currentStep, totalSteps = 3 }) => {
  const steps = [
    { number: 1, title: 'Contact Method' },
    { number: 2, title: 'Patient Info' },
    { number: 3, title: 'Confirmation' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.stepContainer}>
        {steps.map((step, index) => (
          <View key={step.number} style={styles.stepWrapper}>
            <View style={styles.stepContent}>
              <View
                style={[
                  styles.stepCircle,
                  currentStep >= step.number && styles.stepCircleActive,
                ]}
              >
                <Text
                  style={[
                    styles.stepNumber,
                    currentStep >= step.number && styles.stepNumberActive,
                  ]}
                >
                  {step.number}
                </Text>
              </View>
              
              <Text
                style={[
                  styles.stepTitle,
                  currentStep >= step.number && styles.stepTitleActive,
                ]}
              >
                {step.title}
              </Text>
            </View>
            
            {index < steps.length - 1 && (
              <View
                style={[
                  styles.stepLine,
                  currentStep > step.number && styles.stepLineActive,
                ]}
              />
            )}
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    paddingVertical: SPACING.xl,
    paddingHorizontal: SPACING.lg,
  },
  
  stepContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  
  stepWrapper: {
    flex: 1,
    alignItems: 'center',
    position: 'relative',
  },
  
  stepContent: {
    alignItems: 'center',
    zIndex: 2,
  },
  
  stepCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.lightGray,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
    borderWidth: 2,
    borderColor: COLORS.lightGray,
  },
  
  stepCircleActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  
  stepNumber: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.medium,
    color: COLORS.gray,
  },
  
  stepNumberActive: {
    color: COLORS.white,
  },
  
  stepTitle: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.regular,
    color: COLORS.gray,
    textAlign: 'center',
  },
  
  stepTitleActive: {
    color: COLORS.primary,
    fontFamily: FONTS.medium,
  },
  
  stepLine: {
    position: 'absolute',
    top: 20,
    left: '50%',
    right: '-50%',
    height: 2,
    backgroundColor: COLORS.lightGray,
    zIndex: 1,
  },
  
  stepLineActive: {
    backgroundColor: COLORS.primary,
  },
});

export default StepIndicator;
