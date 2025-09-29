import { Platform, Dimensions } from 'react-native';

export const getDeviceInfo = () => {
  const { width, height } = Dimensions.get('window');
  
  return {
    platform: Platform.OS,
    version: Platform.Version,
    screenWidth: width,
    screenHeight: height,
    isTablet: width >= 768,
    timestamp: Date.now(),
  };
};

export const getDeviceType = () => {
  const { width } = Dimensions.get('window');
  
  if (width >= 768) {
    return 'tablet';
  } else if (width >= 414) {
    return 'large-phone';
  } else {
    return 'phone';
  }
};
