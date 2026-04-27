import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {useRoute, useNavigation} from '@react-navigation/native';
import {colors, fontSize, fontWeight, spacing, borderRadius} from '../theme/colors';
import {useCampaigns} from '../store/CampaignContext';
import type {RootStackParamList} from '../navigation/types';

export const SubmitVideoScreen: React.FC = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const {getCampaign, submitVideo} = useCampaigns();
  const {campaignId} = route.params as {campaignId: string};
  const campaign = getCampaign(campaignId);

  const [videoUrl, setVideoUrl] = useState('');
  const [platform, setPlatform] = useState<'tiktok' | 'instagram' | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!campaign) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Campaign not found</Text>
      </View>
    );
  }

  const isValidUrl = (url: string): boolean => {
    const tiktokRegex = /^https?:\/\/(www\.)?(tiktok\.com|vm\.tiktok\.com)\/.+/i;
    const instagramRegex = /^https?:\/\/(www\.)?instagram\.com\/(reel|p)\/.+/i;
    return tiktokRegex.test(url) || instagramRegex.test(url);
  };

  const detectPlatform = (url: string) => {
    if (url.includes('tiktok.com')) {
      setPlatform('tiktok');
    } else if (url.includes('instagram.com')) {
      setPlatform('instagram');
    } else {
      setPlatform(null);
    }
  };

  const handleUrlChange = (text: string) => {
    setVideoUrl(text);
    detectPlatform(text);
  };

  const handleSubmit = () => {
    if (!videoUrl.trim()) {
      Alert.alert('Missing URL', 'Please paste your video URL');
      return;
    }

    if (!isValidUrl(videoUrl)) {
      Alert.alert(
        'Invalid URL',
        'Please enter a valid TikTok or Instagram Reels URL',
      );
      return;
    }

    setIsSubmitting(true);

    // Simulate submission delay
    setTimeout(() => {
      submitVideo(campaignId, videoUrl.trim());
      setIsSubmitting(false);
      Alert.alert(
        '🎉 Submitted!',
        `Your video has been submitted for "${campaign.title}". You'll be notified when it's reviewed.`,
        [
          {
            text: 'View Status',
            onPress: () => navigation.goBack(),
          },
        ],
      );
    }, 1500);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">

        {/* Campaign Summary */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <View style={[styles.brandIcon, {backgroundColor: campaign.brandColor + '20'}]}>
              <Text style={styles.brandEmoji}>{campaign.brandLogo}</Text>
            </View>
            <View style={styles.summaryInfo}>
              <Text style={styles.summaryBrand}>{campaign.brand}</Text>
              <Text style={styles.summaryTitle}>{campaign.title}</Text>
            </View>
          </View>
          <View style={styles.payoutRow}>
            <Text style={styles.payoutLabel}>Payout on approval</Text>
            <Text style={[styles.payoutAmount, {color: campaign.brandColor}]}>
              ${campaign.payoutPerVideo}
            </Text>
          </View>
        </View>

        {/* Platform Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Platform</Text>
          <View style={styles.platformRow}>
            <TouchableOpacity
              style={[
                styles.platformButton,
                platform === 'tiktok' && styles.platformButtonActive,
                platform === 'tiktok' && {borderColor: '#FE2C55'},
              ]}
              onPress={() => {
                setPlatform('tiktok');
                if (!videoUrl) {
                  setVideoUrl('https://www.tiktok.com/@');
                }
              }}>
              <Text style={styles.platformIcon}>🎵</Text>
              <Text
                style={[
                  styles.platformText,
                  platform === 'tiktok' && styles.platformTextActive,
                ]}>
                TikTok
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.platformButton,
                platform === 'instagram' && styles.platformButtonActive,
                platform === 'instagram' && {borderColor: '#E1306C'},
              ]}
              onPress={() => {
                setPlatform('instagram');
                if (!videoUrl) {
                  setVideoUrl('https://www.instagram.com/reel/');
                }
              }}>
              <Text style={styles.platformIcon}>📸</Text>
              <Text
                style={[
                  styles.platformText,
                  platform === 'instagram' && styles.platformTextActive,
                ]}>
                Instagram
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* URL Input */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Video URL</Text>
          <Text style={styles.sectionHint}>
            Paste the public link to your published video
          </Text>
          <View style={styles.inputContainer}>
            <Text style={styles.inputIcon}>🔗</Text>
            <TextInput
              style={styles.input}
              placeholder="https://www.tiktok.com/@username/video/..."
              placeholderTextColor={colors.textTertiary}
              value={videoUrl}
              onChangeText={handleUrlChange}
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="url"
              returnKeyType="done"
            />
          </View>
          {videoUrl.length > 0 && !isValidUrl(videoUrl) && (
            <Text style={styles.errorHint}>
              ⚠️ Enter a valid TikTok or Instagram URL
            </Text>
          )}
          {videoUrl.length > 0 && isValidUrl(videoUrl) && (
            <Text style={styles.successHint}>
              ✅ Valid {platform === 'tiktok' ? 'TikTok' : 'Instagram'} URL
            </Text>
          )}
        </View>

        {/* Checklist */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Before Submitting</Text>
          <View style={styles.checklistCard}>
            {[
              'Video is published and public',
              'Content follows the campaign brief',
              'All requirements are met',
              'Brand is tagged correctly',
              'Proper hashtags are included',
            ].map((item, index) => (
              <View key={index} style={styles.checklistRow}>
                <View style={styles.checkbox}>
                  <Text style={styles.checkboxIcon}>☐</Text>
                </View>
                <Text style={styles.checklistText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Submit Info */}
        <View style={styles.infoCard}>
          <Text style={styles.infoIcon}>💡</Text>
          <Text style={styles.infoText}>
            After submission, our team will review your video within 24-48 hours.
            You'll be notified of the result and any feedback.
          </Text>
        </View>

        <View style={{height: 120}} />
      </ScrollView>

      {/* Submit Button */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={[
            styles.submitButton,
            {backgroundColor: campaign.brandColor},
            (!isValidUrl(videoUrl) || isSubmitting) && styles.submitButtonDisabled,
          ]}
          onPress={handleSubmit}
          disabled={!isValidUrl(videoUrl) || isSubmitting}
          activeOpacity={0.8}>
          {isSubmitting ? (
            <Text style={styles.submitButtonText}>Submitting...</Text>
          ) : (
            <>
              <Text style={styles.submitButtonText}>Submit for Review</Text>
              <Text style={styles.submitButtonSub}>
                ${campaign.payoutPerVideo} on approval
              </Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  errorText: {
    color: colors.textPrimary,
    fontSize: fontSize.lg,
    textAlign: 'center',
    marginTop: spacing.huge,
  },

  // Summary Card
  summaryCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.xxl,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  brandIcon: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandEmoji: {
    fontSize: 24,
  },
  summaryInfo: {
    flex: 1,
  },
  summaryBrand: {
    color: colors.textSecondary,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
  },
  summaryTitle: {
    color: colors.textPrimary,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
  },
  payoutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.backgroundTertiary,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  payoutLabel: {
    color: colors.textTertiary,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
  },
  payoutAmount: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.extrabold,
  },

  // Sections
  section: {
    marginBottom: spacing.xxl,
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    marginBottom: spacing.sm,
  },
  sectionHint: {
    color: colors.textTertiary,
    fontSize: fontSize.sm,
    marginBottom: spacing.md,
  },

  // Platform Buttons
  platformRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  platformButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.lg,
    borderWidth: 2,
    borderColor: colors.border,
  },
  platformButtonActive: {
    backgroundColor: colors.cardElevated,
  },
  platformIcon: {
    fontSize: 22,
  },
  platformText: {
    color: colors.textSecondary,
    fontSize: fontSize.md,
    fontWeight: fontWeight.semibold,
  },
  platformTextActive: {
    color: colors.textPrimary,
  },

  // URL Input
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.lg,
  },
  inputIcon: {
    fontSize: 18,
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: fontSize.md,
    paddingVertical: spacing.lg,
  },
  errorHint: {
    color: colors.error,
    fontSize: fontSize.sm,
    marginTop: spacing.sm,
  },
  successHint: {
    color: colors.success,
    fontSize: fontSize.sm,
    marginTop: spacing.sm,
  },

  // Checklist
  checklistCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.md,
  },
  checklistRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  checkbox: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxIcon: {
    color: colors.textTertiary,
    fontSize: 18,
  },
  checklistText: {
    color: colors.textSecondary,
    fontSize: fontSize.md,
    flex: 1,
  },

  // Info Card
  infoCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.pendingBg,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.pending + '20',
  },
  infoIcon: {
    fontSize: 20,
  },
  infoText: {
    color: colors.textSecondary,
    fontSize: fontSize.sm,
    lineHeight: 20,
    flex: 1,
  },

  // Bottom Bar
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  submitButton: {
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  submitButtonDisabled: {
    opacity: 0.5,
  },
  submitButtonText: {
    color: colors.textPrimary,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
  },
  submitButtonSub: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    marginTop: 2,
  },
});
