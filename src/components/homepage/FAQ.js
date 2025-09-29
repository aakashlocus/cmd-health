import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, FONTS, FONT_SIZES, SPACING, BORDER_RADIUS } from '../../constants';

const FAQ = () => {
  const [expandedId, setExpandedId] = useState(null);

  const faqData = [
    {
      id: 1,
      question: 'What services are covered through the pediatrician at home service?',
      answer: 'While our pediatrician at home in Dubai is perfect for non-emergency medical requirements, for urgent or serious situations, we recommend visiting the nearest hospital. Our expert pediatrician can assist with various health problems, but severe emergencies may necessitate specialized hospital equipment and immediate intervention.'
    },
    {
      id: 2,
      question: 'Can your pediatrician handle emergencies at home?',
      answer: 'While our pediatrician at home in Dubai is perfect for non-emergency medical requirements, for urgent or serious situations, we recommend visiting the nearest hospital. Our expert pediatrician can assist with various health problems, but severe emergencies may necessitate specialized hospital equipment and immediate intervention.'
    },
    {
      id: 3,
      question: 'Does the pediatrician treat newborns at home?',
      answer: 'While our pediatrician at home in Dubai is perfect for non-emergency medical requirements, for urgent or serious situations, we recommend visiting the nearest hospital. Our expert pediatrician can assist with various health problems, but severe emergencies may necessitate specialized hospital equipment and immediate intervention.'
    },
    {
      id: 4,
      question: 'What should I do before the pediatrician reaches my home?',
      answer: 'While our pediatrician at home in Dubai is perfect for non-emergency medical requirements, for urgent or serious situations, we recommend visiting the nearest hospital. Our expert pediatrician can assist with various health problems, but severe emergencies may necessitate specialized hospital equipment and immediate intervention.'
    },
    {
      id: 5,
      question: 'When soon should I schedule a pediatric home visit for ongoing care?',
      answer: 'While our pediatrician at home in Dubai is perfect for non-emergency medical requirements, for urgent or serious situations, we recommend visiting the nearest hospital. Our expert pediatrician can assist with various health problems, but severe emergencies may necessitate specialized hospital equipment and immediate intervention.'
    }
  ];

  const toggleExpanded = (id) => {
    setExpandedId(prevId => (prevId === id ? null : id));
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Frequently Asked Questions</Text>
      </View>

      <View style={styles.faqContainer}>
        {faqData.map((item) => (
          <View
            key={item.id}
            style={[
              styles.faqItem,
              expandedId === item.id && styles.faqItemExpanded
            ]}
          >
                   <TouchableOpacity
                     style={styles.questionContainer}
                     onPress={() => toggleExpanded(item.id)}
                   >
                     <Text style={styles.question}>{item.question}</Text>
                     <Text style={styles.expandIcon}>
                       {expandedId === item.id ? '−' : '+'}
                     </Text>
                   </TouchableOpacity>

            {expandedId === item.id && (
              <View style={styles.answerContainer}>
                <Text style={styles.answer}>{item.answer}</Text>
              </View>
            )}
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.secondary, // Light green background from Figma
    paddingVertical: SPACING.xxxl,
    paddingHorizontal: SPACING.xl,
  },
  header: {
    alignItems: 'center',
    marginBottom: SPACING.xxxl,
  },
  title: {
    fontSize: FONT_SIZES.heading, // Larger title size
    fontFamily: FONTS.semiBold, // SemiBold as per Figma
    color: COLORS.primary, // Primary green color
    textAlign: 'center',
    lineHeight: FONT_SIZES.heading * 1.2, // Adjust line height for better readability
    maxWidth: 800,
  },
  faqContainer: {
    maxWidth: 856, // Max width from Figma
    alignSelf: 'center',
    width: '100%',
  },
  faqItem: {
    backgroundColor: COLORS.white, // White background for collapsed items
    borderRadius: BORDER_RADIUS.lg, // 15px border radius
    marginBottom: SPACING.lg, // Consistent spacing between items
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  faqItemExpanded: {
    backgroundColor: COLORS.secondary, // Light green background for expanded items
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.24,
    shadowRadius: 23,
    elevation: 8,
  },
  questionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md, // Adjusted padding
    paddingHorizontal: SPACING.xxl, // Adjusted padding
  },
  question: {
    fontSize: FONT_SIZES.lg, // 18px font size
    fontFamily: FONTS.medium, // Medium font weight
    color: COLORS.textSecondary, // Text color from Figma
    flex: 1,
    marginRight: SPACING.md,
    lineHeight: FONT_SIZES.lg * 1.77, // Line height 32px for 18px font
  },
   expandIcon: {
     fontSize: 24,
     color: COLORS.primary,
     fontWeight: 'bold',
     textAlign: 'center',
     width: 28,
     height: 28,
     lineHeight: 28,
   },
  answerContainer: {
    paddingHorizontal: SPACING.xxl,
    paddingBottom: SPACING.md, // Adjusted padding
  },
  answer: {
    fontSize: FONT_SIZES.md, // 16px font size
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary, // Text color from Figma
    lineHeight: FONT_SIZES.md * 1.625, // Line height 26px for 16px font
  },
});

export default FAQ;
