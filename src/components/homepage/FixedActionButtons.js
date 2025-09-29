import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Linking, Alert } from 'react-native';
import { COLORS, FONTS, FONT_SIZES, SPACING } from '../../constants';
import { useLeadTracking } from '../../hooks';

const FixedActionButtons = ({ onBookNowPress }) => {
  const { trackButtonClick } = useLeadTracking();

  const handleWhatsAppPress = async () => {
    await trackButtonClick('whatsapp-btn', {
      utm_source: 'mobile_app',
      utm_campaign: 'pediatric_home_visit',
      button_location: 'bottom_right',
      page_url: 'home_screen'
    });

    const phoneNumber = '+971501234567';
    const message = 'Hello! I would like to book a pediatric home visit.';
    const url = `whatsapp://send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;
    
    Linking.canOpenURL(url)
      .then((supported) => {
        if (supported) {
          return Linking.openURL(url);
        } else {
          Alert.alert(
            'WhatsApp not available',
            'WhatsApp is not installed on this device. Please install WhatsApp or call us directly.',
            [
              { text: 'Call Instead', onPress: handleCallPress },
              { text: 'Cancel', style: 'cancel' }
            ]
          );
        }
      })
      .catch((error) => {
        console.error('Error opening WhatsApp:', error);
        Alert.alert('Error', 'Unable to open WhatsApp. Please try calling us directly.');
      });
  };

  const handleCallPress = async () => {
    await trackButtonClick('call-btn', {
      utm_source: 'mobile_app',
      utm_campaign: 'pediatric_home_visit',
      button_location: 'bottom_left',
      page_url: 'home_screen'
    });

    const phoneNumber = '+971501234567';
    const url = `tel:${phoneNumber}`;
    
    Linking.canOpenURL(url)
      .then((supported) => {
        if (supported) {
          return Linking.openURL(url);
        } else {
          Alert.alert('Error', 'Unable to make phone calls on this device.');
        }
      })
      .catch((error) => {
        console.error('Error making phone call:', error);
        Alert.alert('Error', 'Unable to make phone call. Please try again.');
      });
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={[styles.actionButton, styles.callButton]} 
        onPress={handleCallPress}
        activeOpacity={0.8}
      >
        <Text style={styles.callIcon}>📞</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={[styles.actionButton, styles.whatsappButton]} 
        onPress={handleWhatsAppPress}
        activeOpacity={0.8}
      >
        <Text style={styles.whatsappIcon}>💬</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    pointerEvents: 'box-none',
  },
  
  actionButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  
  whatsappButton: {
    backgroundColor: '#25D366',
  },
  
  callButton: {
    backgroundColor: COLORS.primary,
  },
  
  whatsappIcon: {
    fontSize: 30,
    color: COLORS.white,
  },
  
  callIcon: {
    fontSize: 30,
    color: COLORS.white,
  },
});

export default FixedActionButtons;
