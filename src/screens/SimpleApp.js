import React, { useState, useEffect } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import { COLORS } from '../constants';
import { LeadTrackingProvider } from '../context';
import { ErrorBoundary } from '../components/shared';
import { leadTrackingService } from '../services';
import HomeScreen from './HomeScreen';
import BookingScreen from './BookingScreen';

const SimpleApp = () => {
  const [currentScreen, setCurrentScreen] = useState('Home');

  // Removed auto-clear on startup to preserve data

  const navigateToBooking = () => {
    setCurrentScreen('Booking');
  };

  const navigateToHome = () => {
    setCurrentScreen('Home');
  };

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'Booking':
        return <BookingScreen onBack={navigateToHome} />;
      case 'Home':
      default:
        return <HomeScreen onBookNow={navigateToBooking} />;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.white}
      />
      <ErrorBoundary>
        <LeadTrackingProvider>
          {renderCurrentScreen()}
        </LeadTrackingProvider>
      </ErrorBoundary>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
});

export default SimpleApp;
