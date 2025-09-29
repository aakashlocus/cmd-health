import uuid from 'react-native-uuid';

export const generateUUID = () => {
  return uuid.v4();
};

export const generateUserRefId = () => {
  return `user_${generateUUID()}`;
};
