import React, { createContext, useContext, useEffect, useState } from 'react';
import { leadTrackingService } from '../services';

const LeadTrackingContext = createContext();

export const useLeadTrackingContext = () => {
  const context = useContext(LeadTrackingContext);
  if (!context) {
    throw new Error('useLeadTrackingContext must be used within a LeadTrackingProvider');
  }
  return context;
};

export const LeadTrackingProvider = ({ children }) => {
  const [isInitialized, setIsInitialized] = useState(false);
  const [userRefId, setUserRefId] = useState(null);

  useEffect(() => {
    const initializeTracking = async () => {
      try {
        await leadTrackingService.init();
        const refId = leadTrackingService.getUserRefId();
        setUserRefId(refId);
        setIsInitialized(true);
      } catch (error) {
        console.error('Failed to initialize lead tracking:', error);
        setIsInitialized(true);
      }
    };

    initializeTracking();
  }, []);

  const trackInteraction = async (interactionData) => {
    if (!isInitialized) return;
    
    try {
      await leadTrackingService.trackInteraction(interactionData);
    } catch (error) {
      console.error('Failed to track interaction:', error);
    }
  };

  const trackButtonClick = async (buttonId, additionalData = {}) => {
    return await trackInteraction({
      type: 'button_click',
      buttonId,
      ...additionalData,
    });
  };

  const trackFormInteraction = async (formId, fieldId, action, value = null) => {
    return await trackInteraction({
      type: 'form_interaction',
      formId,
      fieldId,
      action,
      value,
    });
  };

  const trackPageView = async (pageUrl, additionalData = {}) => {
    return await trackInteraction({
      type: 'page_view',
      pageUrl,
      ...additionalData,
    });
  };

  const getLeadData = async () => {
    if (!isInitialized) return [];
    
    try {
      return await leadTrackingService.getLeadData();
    } catch (error) {
      console.error('Failed to get lead data:', error);
      return [];
    }
  };

  const value = {
    isInitialized,
    userRefId,
    trackInteraction,
    trackButtonClick,
    trackFormInteraction,
    trackPageView,
    getLeadData,
  };

  return (
    <LeadTrackingContext.Provider value={value}>
      {children}
    </LeadTrackingContext.Provider>
  );
};
