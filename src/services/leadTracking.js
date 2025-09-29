import { generateUserRefId, getDeviceInfo } from '../utilities';
import { storeData, getData, StorageKeys } from '../utilities/storage';

class LeadTrackingService {
  constructor() {
    this.userRefId = null;
    this.leadData = [];
    this.init();
  }

  async init() {
    try {
      let userRefId = await getData(StorageKeys.USER_REF_ID);
      if (!userRefId) {
        userRefId = generateUserRefId();
        await storeData(StorageKeys.USER_REF_ID, userRefId);
      }
      this.userRefId = userRefId;

      const existingLeadData = await getData(StorageKeys.LEAD_DATA);
      this.leadData = existingLeadData || [];
    } catch (error) {
      console.error('Error initializing lead tracking:', error);
    }
  }

  async resetForDemo() {
    try {
      this.leadData = [];
      await storeData(StorageKeys.LEAD_DATA, []);
      console.log('Lead data cleared for demo');
    } catch (error) {
      console.error('Error clearing lead data:', error);
    }
  }

  async trackInteraction(interactionData) {
    try {
      const deviceInfo = getDeviceInfo();
      const timestamp = Date.now();

      const leadEntry = {
        id: `lead_${timestamp}_${Math.random().toString(36).substr(2, 9)}`,
        userRefId: this.userRefId,
        timestamp,
        currentPageUrl: interactionData.page_url || 'home_screen',
        buttonId: interactionData.buttonId || interactionData.type,
        utmParameters: {
          utm_source: interactionData.utm_source || 'mobile_app',
          utm_campaign: interactionData.utm_campaign || 'pediatric_home_visit',
          utm_medium: interactionData.utm_medium || 'app',
        },
        deviceType: deviceInfo.isTablet ? 'tablet' : 'mobile',
        platformInfo: {
          platform: deviceInfo.platform,
          version: deviceInfo.version,
          screenWidth: deviceInfo.screenWidth,
          screenHeight: deviceInfo.screenHeight,
        },
        formData: interactionData.formData || null,
        deviceInfo,
        ...interactionData,
      };

      this.leadData.push(leadEntry);
      await storeData(StorageKeys.LEAD_DATA, this.leadData);

      console.log('Lead tracked:', leadEntry);
      return leadEntry;
    } catch (error) {
      console.error('Error tracking interaction:', error);
      return null;
    }
  }

  async trackButtonClick(buttonId, additionalData = {}) {
    return this.trackInteraction({
      type: 'button_click',
      buttonId,
      ...additionalData,
    });
  }

  async trackFormInteraction(formId, fieldId, action, value = null) {
    return this.trackInteraction({
      type: 'form_interaction',
      formId,
      fieldId,
      action,
      value,
      page_url: 'booking_confirmation',
    });
  }

  async trackPageView(pageUrl, additionalData = {}) {
    return this.trackInteraction({
      type: 'page_view',
      pageUrl,
      ...additionalData,
    });
  }

  async getLeadData() {
    return this.leadData;
  }

  async clearLeadData() {
    this.leadData = [];
    await storeData(StorageKeys.LEAD_DATA, []);
  }

  getUserRefId() {
    return this.userRefId;
  }
}

export default new LeadTrackingService();
