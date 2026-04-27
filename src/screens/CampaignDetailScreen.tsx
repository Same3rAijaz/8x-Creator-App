import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Linking,
  Dimensions,
  Alert,
} from 'react-native';
import {useRoute, useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {colors, fontSize, fontWeight, spacing, borderRadius} from '../theme/colors';
import {useCampaigns} from '../store/CampaignContext';
import {StatusBadge} from '../components/StatusBadge';
import type {RootStackParamList} from '../navigation/types';
import type {ExampleVideo} from '../data/campaigns';

const {width: SCREEN_WIDTH} = Dimensions.get('window');

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const CampaignDetailScreen: React.FC = () => {
  const route = useRoute();
  const navigation = useNavigation<NavigationProp>();
  const {getCampaign} = useCampaigns();
  const {campaignId} = route.params as {campaignId: string};
  const campaign = getCampaign(campaignId);

  if (!campaign) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Campaign not found</Text>
      </View>
    );
  }

  const daysLeft = Math.max(
    0,
    Math.ceil(
      (campaign.deadlineDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24),
    ),
  );

  const handleWatchVideo = (video: ExampleVideo) => {
    Linking.openURL(video.videoUrl).catch(() => {
      Alert.alert('Info', `Example video: "${video.title}" by ${video.creator}\n\nURL: ${video.videoUrl}\n\n(Mock data — URL is for demonstration)`);
    });
  };

  const canSubmit = campaign.submissionStatus === 'none' || campaign.submissionStatus === 'rejected';

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>

        {/* Brand Header Card */}
        <View style={[styles.heroCard, {borderLeftColor: campaign.brandColor}]}>
          <View style={styles.heroTop}>
            <View style={[styles.brandLogo, {backgroundColor: campaign.brandColor + '20'}]}>
              <Text style={styles.brandEmoji}>{campaign.brandLogo}</Text>
            </View>
            <View style={styles.heroInfo}>
              <Text style={styles.brandName}>{campaign.brand}</Text>
              <Text style={styles.category}>{campaign.category}</Text>
            </View>
            {campaign.submissionStatus !== 'none' && (
              <StatusBadge status={campaign.submissionStatus} size="md" />
            )}
          </View>
          <Text style={styles.campaignTitle}>{campaign.title}</Text>

          {/* Stats Row */}
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>${campaign.payoutPerVideo}</Text>
              <Text style={styles.statLabel}>Per Video</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={[styles.statValue, daysLeft <= 5 && {color: colors.error}]}>
                {daysLeft}d
              </Text>
              <Text style={styles.statLabel}>Left</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>{campaign.spotsRemaining}</Text>
              <Text style={styles.statLabel}>Spots Open</Text>
            </View>
          </View>
        </View>

        {/* Submission Info (if submitted) */}
        {campaign.submissionStatus !== 'none' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📤 Your Submission</Text>
            <View style={styles.submissionCard}>
              <View style={styles.submissionRow}>
                <Text style={styles.submissionLabel}>Status</Text>
                <StatusBadge status={campaign.submissionStatus} size="md" />
              </View>
              <View style={styles.submissionRow}>
                <Text style={styles.submissionLabel}>Submitted</Text>
                <Text style={styles.submissionValue}>{campaign.submittedAt}</Text>
              </View>
              <View style={styles.submissionRow}>
                <Text style={styles.submissionLabel}>URL</Text>
                <Text style={styles.submissionUrl} numberOfLines={1}>
                  {campaign.submittedUrl}
                </Text>
              </View>
              {campaign.submissionStatus === 'rejected' && (
                <View style={styles.rejectedNote}>
                  <Text style={styles.rejectedNoteText}>
                    💡 You can resubmit a new video for this campaign
                  </Text>
                </View>
              )}
            </View>
          </View>
        )}

        {/* Brief Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📋 Campaign Brief</Text>
          <View style={styles.briefCard}>
            <Text style={styles.briefText}>{campaign.brief}</Text>
          </View>
        </View>

        {/* Requirements */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>✅ Requirements</Text>
          <View style={styles.requirementsCard}>
            {campaign.requirements.map((req, index) => (
              <View key={index} style={styles.requirementRow}>
                <View style={styles.checkCircle}>
                  <Text style={styles.checkMark}>•</Text>
                </View>
                <Text style={styles.requirementText}>{req}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Example Videos */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            🎬 Example Videos ({campaign.exampleVideos.length})
          </Text>
          <Text style={styles.sectionSubtitle}>
            Watch these for inspiration on style and format
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.videosContainer}>
            {campaign.exampleVideos.map(video => (
              <TouchableOpacity
                key={video.id}
                style={styles.videoCard}
                onPress={() => handleWatchVideo(video)}
                activeOpacity={0.8}>
                <Image
                  source={{uri: video.thumbnailUrl}}
                  style={styles.videoThumbnail}
                  resizeMode="cover"
                />
                <View style={styles.videoDuration}>
                  <Text style={styles.durationText}>{video.duration}</Text>
                </View>
                <View style={styles.playOverlay}>
                  <View style={styles.playButton}>
                    <Text style={styles.playIcon}>▶</Text>
                  </View>
                </View>
                <View style={styles.videoInfo}>
                  <Text style={styles.videoTitle} numberOfLines={1}>
                    {video.title}
                  </Text>
                  <Text style={styles.videoCreator}>{video.creator}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Deadline banner */}
        <View style={styles.deadlineBanner}>
          <Text style={styles.deadlineIcon}>⏰</Text>
          <View style={styles.deadlineInfo}>
            <Text style={styles.deadlineTitle}>Deadline: {campaign.deadline}</Text>
            <Text style={styles.deadlineSubtext}>
              {daysLeft} days remaining • {campaign.spotsRemaining} spots left
            </Text>
          </View>
        </View>

        {/* Spacer for bottom button */}
        <View style={{height: 100}} />
      </ScrollView>

      {/* Bottom Submit Button */}
      {canSubmit && (
        <View style={styles.bottomBar}>
          <TouchableOpacity
            style={[styles.submitButton, {backgroundColor: campaign.brandColor}]}
            onPress={() => navigation.navigate('SubmitVideo', {campaignId: campaign.id})}
            activeOpacity={0.8}>
            <Text style={styles.submitButtonText}>
              {campaign.submissionStatus === 'rejected' ? 'Resubmit Video' : 'Submit Video'}
            </Text>
            <Text style={styles.submitButtonPayout}>
              Earn ${campaign.payoutPerVideo}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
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
  },
  errorText: {
    color: colors.textPrimary,
    fontSize: fontSize.lg,
    textAlign: 'center',
    marginTop: spacing.huge,
  },

  // Hero Card
  heroCard: {
    backgroundColor: colors.card,
    marginHorizontal: spacing.lg,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    borderLeftWidth: 4,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.xl,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
    gap: spacing.md,
  },
  brandLogo: {
    width: 52,
    height: 52,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandEmoji: {
    fontSize: 26,
  },
  heroInfo: {
    flex: 1,
  },
  brandName: {
    color: colors.textPrimary,
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
  },
  category: {
    color: colors.textTertiary,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginTop: 2,
  },
  campaignTitle: {
    color: colors.textPrimary,
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.extrabold,
    lineHeight: 32,
    marginBottom: spacing.lg,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: colors.backgroundTertiary,
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.md,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    color: colors.primaryLight,
    fontSize: fontSize.xl,
    fontWeight: fontWeight.extrabold,
  },
  statLabel: {
    color: colors.textTertiary,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 2,
  },

  // Sections
  section: {
    marginBottom: spacing.xxl,
    paddingHorizontal: spacing.lg,
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    marginBottom: spacing.sm,
  },
  sectionSubtitle: {
    color: colors.textTertiary,
    fontSize: fontSize.sm,
    marginBottom: spacing.md,
  },

  // Brief
  briefCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    borderWidth: 1,
    borderColor: colors.border,
  },
  briefText: {
    color: colors.textSecondary,
    fontSize: fontSize.md,
    lineHeight: 24,
  },

  // Requirements
  requirementsCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.md,
  },
  requirementRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.successBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  checkMark: {
    color: colors.success,
    fontSize: 14,
    fontWeight: fontWeight.bold,
  },
  requirementText: {
    color: colors.textSecondary,
    fontSize: fontSize.md,
    lineHeight: 22,
    flex: 1,
  },

  // Videos
  videosContainer: {
    gap: spacing.md,
    paddingRight: spacing.lg,
  },
  videoCard: {
    width: SCREEN_WIDTH * 0.52,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  videoThumbnail: {
    width: '100%',
    height: SCREEN_WIDTH * 0.7,
    backgroundColor: colors.surfaceHover,
  },
  videoDuration: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderRadius: borderRadius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  durationText: {
    color: colors.textPrimary,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
  },
  playOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: SCREEN_WIDTH * 0.7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playIcon: {
    color: colors.textInverse,
    fontSize: 18,
    marginLeft: 3,
  },
  videoInfo: {
    padding: spacing.md,
  },
  videoTitle: {
    color: colors.textPrimary,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    marginBottom: 2,
  },
  videoCreator: {
    color: colors.textTertiary,
    fontSize: fontSize.xs,
  },

  // Deadline banner
  deadlineBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.warningBg,
    marginHorizontal: spacing.lg,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.warning + '30',
  },
  deadlineIcon: {
    fontSize: 28,
  },
  deadlineInfo: {
    flex: 1,
  },
  deadlineTitle: {
    color: colors.warning,
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
  },
  deadlineSubtext: {
    color: colors.textTertiary,
    fontSize: fontSize.sm,
    marginTop: 2,
  },

  // Submission Card
  submissionCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.md,
  },
  submissionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  submissionLabel: {
    color: colors.textTertiary,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
  },
  submissionValue: {
    color: colors.textPrimary,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
  },
  submissionUrl: {
    color: colors.primaryLight,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    maxWidth: '60%',
  },
  rejectedNote: {
    backgroundColor: colors.errorBg,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginTop: spacing.sm,
  },
  rejectedNoteText: {
    color: colors.error,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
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
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  submitButtonText: {
    color: colors.textPrimary,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
  },
  submitButtonPayout: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
  },
});
