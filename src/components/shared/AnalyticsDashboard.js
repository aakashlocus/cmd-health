import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { COLORS, FONTS, FONT_SIZES, SPACING } from '../../constants';
import { useLeadTracking } from '../../hooks';
import { leadTrackingService } from '../../services';

const AnalyticsDashboard = ({ onClose }) => {
  const [leadData, setLeadData] = useState([]);
  const { getLeadData } = useLeadTracking();

  useEffect(() => {
    loadLeadData();
  }, []);

  // Manual refresh only - no auto-refresh to preserve data

  const loadLeadData = async () => {
    try {
      const data = await leadTrackingService.getLeadData();
      setLeadData(data || []);
    } catch (error) {
      console.error('Error loading lead data:', error);
    }
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  const getButtonDisplayName = (buttonId) => {
    switch (buttonId) {
      case 'whatsapp-btn':
        return 'WhatsApp';
      case 'call-btn':
        return 'Call';
      case 'hero_book_now_button':
        return 'Book Now (Hero)';
      case 'fixed_book_now_button':
        return 'Book Now (Fixed)';
      case 'contact_method_whatsapp_selected':
        return 'WhatsApp Selected';
      case 'contact_method_phone_selected':
        return 'Phone Selected';
      case 'contact_method_email_selected':
        return 'Email Selected';
      case 'contact_method_next':
        return 'Contact Method Next';
      case 'booking_step_1_next':
        return 'Step 1 Next';
      case 'booking_step_2_next':
        return 'Step 2 Next';
      case 'booking_step_3_next':
        return 'Step 3 Next';
      case 'form_submit':
        return 'Form Submit';
      case 'booking_completed':
        return 'Booking Completed';
      default:
        return buttonId;
    }
  };

  const clearAllData = () => {
    Alert.alert(
      'Clear All Data',
      'Are you sure you want to clear all lead tracking data?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            try {
              await leadTrackingService.clearLeadData();
              setLeadData([]);
              Alert.alert('Success', 'All lead data has been cleared.');
            } catch (error) {
              Alert.alert('Error', 'Failed to clear lead data.');
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Analytics Dashboard</Text>
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <Text style={styles.closeButtonText}>✕</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>
            {leadData.filter(lead => lead.buttonId === 'booking_completed').length}
          </Text>
          <Text style={styles.statLabel}>Completed Bookings</Text>
        </View>
        
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>
            {leadData.filter(lead => lead.buttonId === 'whatsapp-btn').length}
          </Text>
          <Text style={styles.statLabel}>WhatsApp Clicks</Text>
        </View>
        
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>
            {leadData.filter(lead => lead.buttonId === 'call-btn').length}
          </Text>
          <Text style={styles.statLabel}>Call Clicks</Text>
        </View>
        
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>
            {leadData.filter(lead => lead.buttonId === 'hero_book_now_button' || lead.buttonId === 'fixed_book_now_button').length}
          </Text>
          <Text style={styles.statLabel}>Book Now Clicks</Text>
        </View>
        
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>
            {leadData.filter(lead => lead.buttonId === 'callback_request_submitted').length}
          </Text>
          <Text style={styles.statLabel}>Callback Requests</Text>
        </View>
      </View>

      <View style={styles.actionsContainer}>
        <TouchableOpacity onPress={loadLeadData} style={styles.actionButton}>
          <Text style={styles.actionButtonText}>Refresh Data</Text>
        </TouchableOpacity>
        
        <TouchableOpacity onPress={clearAllData} style={[styles.actionButton, styles.clearButton]}>
          <Text style={[styles.actionButtonText, styles.clearButtonText]}>Clear All Data</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.dataContainer} showsVerticalScrollIndicator={false}>
        {leadData.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No lead data available</Text>
            <Text style={styles.emptyStateSubtext}>Complete a booking or callback request to see data here. Data is stored permanently until manually cleared.</Text>
          </View>
        ) : (
          <>
            {/* Booking Data */}
            {leadData
              .filter(lead => lead.buttonId === 'booking_completed' && lead.formData)
              .map((lead, index) => (
              <View key={index} style={styles.bookingCard}>
                <View style={styles.bookingHeader}>
                  <Text style={styles.bookingTitle}>Booking #{index + 1}</Text>
                  <Text style={styles.bookingTimestamp}>
                    {formatTimestamp(lead.timestamp)}
                  </Text>
                </View>
                
                <View style={styles.bookingContent}>
                  <View style={styles.bookingSection}>
                    <Text style={styles.sectionTitle}>Patient Information</Text>
                    <View style={styles.infoRow}>
                      <Text style={styles.infoLabel}>Child Name:</Text>
                      <Text style={styles.infoValue}>{lead.formData.childName}</Text>
                    </View>
                    <View style={styles.infoRow}>
                      <Text style={styles.infoLabel}>Child Age:</Text>
                      <Text style={styles.infoValue}>{lead.formData.childAge} years</Text>
                    </View>
                    <View style={styles.infoRow}>
                      <Text style={styles.infoLabel}>Medical Condition:</Text>
                      <Text style={styles.infoValue}>{lead.formData.medicalCondition}</Text>
                    </View>
                  </View>

                  <View style={styles.bookingSection}>
                    <Text style={styles.sectionTitle}>Parent/Guardian Details</Text>
                    <View style={styles.infoRow}>
                      <Text style={styles.infoLabel}>Name:</Text>
                      <Text style={styles.infoValue}>{lead.formData.parentName}</Text>
                    </View>
                    <View style={styles.infoRow}>
                      <Text style={styles.infoLabel}>Phone:</Text>
                      <Text style={styles.infoValue}>{lead.formData.parentPhone}</Text>
                    </View>
                    {lead.formData.parentEmail && (
                      <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Email:</Text>
                        <Text style={styles.infoValue}>{lead.formData.parentEmail}</Text>
                      </View>
                    )}
                  </View>

                  <View style={styles.bookingSection}>
                    <Text style={styles.sectionTitle}>Appointment Details</Text>
                    <View style={styles.infoRow}>
                      <Text style={styles.infoLabel}>Contact Method:</Text>
                      <Text style={styles.infoValue}>{lead.formData.contactMethod}</Text>
                    </View>
                    {lead.formData.preferredDate && (
                      <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Preferred Date:</Text>
                        <Text style={styles.infoValue}>
                          {new Date(lead.formData.preferredDate).toLocaleDateString('en-GB')}
                        </Text>
                      </View>
                    )}
                    {lead.formData.preferredTime && (
                      <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Preferred Time:</Text>
                        <Text style={styles.infoValue}>
                          {new Date(lead.formData.preferredTime).toLocaleTimeString('en-US', {
                            hour: '2-digit',
                            minute: '2-digit',
                            hour12: true
                          })}
                        </Text>
                      </View>
                    )}
                    {lead.formData.additionalNotes && (
                      <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Additional Notes:</Text>
                        <Text style={styles.infoValue}>{lead.formData.additionalNotes}</Text>
                      </View>
                    )}
                  </View>

                  <View style={styles.bookingSection}>
                    <Text style={styles.sectionTitle}>System Information</Text>
                    <View style={styles.infoRow}>
                      <Text style={styles.infoLabel}>User ID:</Text>
                      <Text style={styles.infoValue}>{lead.userRefId}</Text>
                    </View>
                    <View style={styles.infoRow}>
                      <Text style={styles.infoLabel}>Device:</Text>
                      <Text style={styles.infoValue}>{lead.deviceType} ({lead.platformInfo?.platform})</Text>
                    </View>
                    <View style={styles.infoRow}>
                      <Text style={styles.infoLabel}>Booking Completed:</Text>
                      <Text style={[styles.infoValue, styles.successText]}>✓ Yes</Text>
                    </View>
                  </View>
                </View>
              </View>
            ))}

            {/* Callback Request Data */}
            {leadData
              .filter(lead => lead.buttonId === 'callback_request_submitted' && lead.formData)
              .map((lead, index) => (
              <View key={`callback-${index}`} style={styles.bookingCard}>
                <View style={styles.bookingHeader}>
                  <Text style={styles.bookingTitle}>Callback Request #{index + 1}</Text>
                  <Text style={styles.bookingTimestamp}>
                    {formatTimestamp(lead.timestamp)}
                  </Text>
                </View>
                
                <View style={styles.bookingContent}>
                  <View style={styles.bookingSection}>
                    <Text style={styles.sectionTitle}>Contact Information</Text>
                    <View style={styles.infoRow}>
                      <Text style={styles.infoLabel}>Name:</Text>
                      <Text style={styles.infoValue}>{lead.formData.name}</Text>
                    </View>
                    <View style={styles.infoRow}>
                      <Text style={styles.infoLabel}>Mobile Number:</Text>
                      <Text style={styles.infoValue}>{lead.formData.mobileNumber}</Text>
                    </View>
                    <View style={styles.infoRow}>
                      <Text style={styles.infoLabel}>Email ID:</Text>
                      <Text style={styles.infoValue}>{lead.formData.email}</Text>
                    </View>
                  </View>

                  <View style={styles.bookingSection}>
                    <Text style={styles.sectionTitle}>Request Details</Text>
                    <View style={styles.infoRow}>
                      <Text style={styles.infoLabel}>Request Type:</Text>
                      <Text style={styles.infoValue}>Callback Request</Text>
                    </View>
                    <View style={styles.infoRow}>
                      <Text style={styles.infoLabel}>Source:</Text>
                      <Text style={styles.infoValue}>Homepage Callback Section</Text>
                    </View>
                    <View style={styles.infoRow}>
                      <Text style={styles.infoLabel}>Status:</Text>
                      <Text style={[styles.infoValue, styles.successText]}>New Lead</Text>
                    </View>
                  </View>

                  <View style={styles.bookingSection}>
                    <Text style={styles.sectionTitle}>System Information</Text>
                    <View style={styles.infoRow}>
                      <Text style={styles.infoLabel}>User ID:</Text>
                      <Text style={styles.infoValue}>{lead.userRefId}</Text>
                    </View>
                    <View style={styles.infoRow}>
                      <Text style={styles.infoLabel}>Device:</Text>
                      <Text style={styles.infoValue}>{lead.deviceType} ({lead.platformInfo?.platform})</Text>
                    </View>
                    <View style={styles.infoRow}>
                      <Text style={styles.infoLabel}>Callback Request Submitted:</Text>
                      <Text style={[styles.infoValue, styles.successText]}>✓ Yes</Text>
                    </View>
                  </View>
                </View>
              </View>
            ))}
          </>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  
  title: {
    fontSize: FONT_SIZES.xl,
    fontFamily: FONTS.bold,
    color: COLORS.textPrimary,
  },
  
  closeButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.lightGray,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  closeButtonText: {
    fontSize: FONT_SIZES.lg,
    color: COLORS.textSecondary,
  },
  
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    justifyContent: 'space-between',
  },
  
  statCard: {
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: SPACING.sm,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: SPACING.xs,
  },
  
  statNumber: {
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.bold,
    color: COLORS.primary,
    marginBottom: SPACING.xs,
  },
  
  statLabel: {
    fontSize: FONT_SIZES.xs,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 14,
  },
  
  actionsContainer: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    gap: SPACING.md,
  },
  
  actionButton: {
    flex: 1,
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: 8,
    alignItems: 'center',
  },
  
  clearButton: {
    backgroundColor: COLORS.gray,
  },
  
  actionButtonText: {
    color: COLORS.white,
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZES.sm,
  },
  
  clearButtonText: {
    color: COLORS.white,
  },
  
  dataContainer: {
    flex: 1,
    paddingHorizontal: SPACING.xl,
  },
  
  emptyState: {
    alignItems: 'center',
    paddingVertical: SPACING.xxl,
  },
  
  emptyStateText: {
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.medium,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  
  emptyStateSubtext: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  
  bookingCard: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.primary,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  
  bookingTitle: {
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.bold,
    color: COLORS.primary,
  },
  
  bookingTimestamp: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
  },
  
  bookingContent: {
    gap: SPACING.lg,
  },
  
  bookingSection: {
    backgroundColor: COLORS.background,
    borderRadius: 10,
    padding: SPACING.md,
  },
  
  sectionTitle: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.semiBold,
    color: COLORS.primary,
    marginBottom: SPACING.sm,
  },
  
  infoRow: {
    flexDirection: 'row',
    marginBottom: SPACING.xs,
    flexWrap: 'wrap',
  },
  
  infoLabel: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.medium,
    color: COLORS.textSecondary,
    width: 120,
    flexShrink: 0,
  },
  
  infoValue: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.regular,
    color: COLORS.textPrimary,
    flex: 1,
    lineHeight: 18,
  },
  
  successText: {
    color: COLORS.success,
    fontFamily: FONTS.semiBold,
  },
});

export default AnalyticsDashboard;
