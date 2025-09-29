import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, FONTS, FONT_SIZES, SPACING } from '../../constants';

const ContactInfo = () => {
  return (
    <View style={styles.container}>
      <View style={styles.contactItem}>
        <Text style={styles.contactIcon}>📍</Text>
        <Text style={styles.contactText}>Sheikh Zayed Road, Al Barsha 1, Dubai, UAE</Text>
      </View>
      
      <View style={styles.contactItem}>
        <Text style={styles.contactIcon}>📞</Text>
        <Text style={styles.contactText}>+971 4 549 0700</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.xl,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  
  contactIcon: {
    fontSize: 16,
    marginRight: SPACING.sm,
  },
  
  contactText: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});

export default ContactInfo;
