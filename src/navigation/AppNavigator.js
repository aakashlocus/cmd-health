import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { HomeScreen, BookingScreen } from '../screens';
import { COLORS } from '../constants';

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShown: false,
          cardStyle: { backgroundColor: COLORS.white },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: 'CallMyDoctor',
          }}
        />
        
        <Stack.Screen
          name="Booking"
          component={BookingScreen}
          options={{
            title: 'Book Appointment',
            headerShown: true,
            headerStyle: {
              backgroundColor: COLORS.white,
              elevation: 0,
              shadowOpacity: 0,
              borderBottomWidth: 1,
              borderBottomColor: COLORS.lightGray,
            },
            headerTitleStyle: {
              fontFamily: 'Poppins-SemiBold',
              fontSize: 18,
              color: COLORS.textPrimary,
            },
            headerTintColor: COLORS.primary,
            headerBackTitleVisible: false,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
