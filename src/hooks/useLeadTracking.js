import { useCallback } from 'react';
import { useLeadTrackingContext } from '../context';

export const useLeadTracking = () => {
  const {
    isInitialized,
    userRefId,
    trackInteraction,
    trackButtonClick,
    trackFormInteraction,
    trackPageView,
    getLeadData,
  } = useLeadTrackingContext();

  const trackButtonClickCallback = useCallback(async (buttonId, additionalData = {}) => {
    if (!isInitialized) return;
    return await trackButtonClick(buttonId, additionalData);
  }, [isInitialized, trackButtonClick]);

  const trackFormInteractionCallback = useCallback(async (formId, fieldId, action, value = null) => {
    if (!isInitialized) return;
    return await trackFormInteraction(formId, fieldId, action, value);
  }, [isInitialized, trackFormInteraction]);

  const trackPageViewCallback = useCallback(async (pageUrl, additionalData = {}) => {
    if (!isInitialized) return;
    return await trackPageView(pageUrl, additionalData);
  }, [isInitialized, trackPageView]);

  const getLeadDataCallback = useCallback(async () => {
    if (!isInitialized) return [];
    return await getLeadData();
  }, [isInitialized, getLeadData]);

  return {
    isInitialized,
    userRefId,
    trackButtonClick: trackButtonClickCallback,
    trackFormInteraction: trackFormInteractionCallback,
    trackPageView: trackPageViewCallback,
    getLeadData: getLeadDataCallback,
  };
};
