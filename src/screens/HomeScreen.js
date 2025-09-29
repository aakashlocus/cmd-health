import React, { useState } from 'react';
import { ScrollView, StyleSheet, View, TouchableOpacity, Text } from 'react-native';
import {
  Header,
  HeroBanner,
  ContactInfo,
  ServiceHighlights,
  DoctorProfiles,
  PatientTestimonials,
  FixedActionButtons,
  ThreeStepGuide,
  RequestCallback,
  FAQ,
  BookPediatrician,
  AnalyticsDashboard,
} from '../components';
import { COLORS, FONTS, FONT_SIZES } from '../constants';
import { useLeadTracking } from '../hooks';

const HomeScreen = ({ onBookNow }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const { trackButtonClick, trackPageView } = useLeadTracking();

  const handleMenuPress = async () => {
    await trackButtonClick('menu_button');
    setIsMenuOpen(!isMenuOpen);
  };

  const handleCallPress = async () => {
    await trackButtonClick('header_call_button');
  };

  const handleBookNowPress = async () => {
    await trackButtonClick('hero_book_now_button');
    onBookNow();
  };

  const handleLearnMorePress = async () => {
    await trackButtonClick('hero_learn_more_button');
  };

  const handleWhatsAppPress = async () => {
    await trackButtonClick('fixed_whatsapp_button');
  };

  const handleCallNowPress = async () => {
    await trackButtonClick('fixed_call_button');
  };

  const handleFixedBookNowPress = async () => {
    await trackButtonClick('fixed_book_now_button');
    onBookNow();
  };

  React.useEffect(() => {
    trackPageView('home_screen');
  }, [trackPageView]);

  if (showAnalytics) {
    return (
      <AnalyticsDashboard onClose={() => setShowAnalytics(false)} />
    );
  }

  return (
    <View style={styles.container}>
      <Header
        onMenuPress={handleMenuPress}
        onCallPress={handleCallPress}
        onAnalyticsPress={() => setShowAnalytics(true)}
      />
      
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <HeroBanner
          onBookNowPress={handleBookNowPress}
        />
        
        <ContactInfo />
        
        <ServiceHighlights onBookNowPress={handleBookNowPress} />
        
               <ThreeStepGuide />
               
               <RequestCallback />
               
               <FAQ />
               
               <BookPediatrician onBookNow={handleBookNowPress} />
               
               <View style={styles.bottomSpacer} />
      </ScrollView>
      
      <FixedActionButtons
        onBookNowPress={handleFixedBookNowPress}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  
  scrollView: {
    flex: 1,
  },
  
  scrollContent: {
    paddingBottom: 100,
  },
  
  bottomSpacer: {
    height: 20,
  },
});

export default HomeScreen;
