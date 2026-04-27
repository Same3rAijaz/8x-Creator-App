import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {colors, fontSize, fontWeight, spacing, borderRadius} from '../theme/colors';
import {useCampaigns} from '../store/CampaignContext';
import {StatusBadge} from '../components/StatusBadge';
import type {RootStackParamList} from '../navigation/types';
import type {Campaign, SubmissionStatus} from '../data/campaigns';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const statusOrder: Record<SubmissionStatus, number> = {
  pending: 0,
  rejected: 1,
  approved: 2,
  none: 3,
};

export const MySubmissionsScreen: React.FC = () => {
  const {getSubmissions} = useCampaigns();
  const navigation = useNavigation<NavigationProp>();
  const submissions = getSubmissions().sort(
    (a, b) => statusOrder[a.submissionStatus] - statusOrder[b.submissionStatus],
  );

  const pendingCount = submissions.filter(s => s.submissionStatus === 'pending').length;
  const approvedCount = submissions.filter(s => s.submissionStatus === 'approved').length;
  const rejectedCount = submissions.filter(s => s.submissionStatus === 'rejected').length;

  const totalEarnings = submissions
    .filter(s => s.submissionStatus === 'approved')
    .reduce((sum, s) => sum + s.payoutPerVideo, 0);

  const renderSubmissionCard = ({item}: {item: Campaign}) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('CampaignDetail', {campaignId: item.id})}
      activeOpacity={0.7}>
      <View style={styles.cardHeader}>
        <View style={styles.brandRow}>
          <View style={[styles.brandIcon, {backgroundColor: item.brandColor + '20'}]}>
            <Text style={styles.brandEmoji}>{item.brandLogo}</Text>
          </View>
          <View style={styles.brandInfo}>
            <Text style={styles.brandName}>{item.brand}</Text>
            <Text style={styles.campaignTitle} numberOfLines={1}>
              {item.title}
            </Text>
          </View>
        </View>
        <StatusBadge status={item.submissionStatus} size="md" />
      </View>

      <View style={styles.cardDetails}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Submitted</Text>
          <Text style={styles.detailValue}>{item.submittedAt}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Payout</Text>
          <Text style={[styles.detailValue, {color: colors.success}]}>
            ${item.payoutPerVideo}
          </Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>URL</Text>
          <Text style={styles.urlValue} numberOfLines={1}>
            {item.submittedUrl}
          </Text>
        </View>
      </View>

      {item.submissionStatus === 'approved' && (
        <View style={styles.approvedBanner}>
          <Text style={styles.approvedText}>
            💰 ${item.payoutPerVideo} earned from this submission
          </Text>
        </View>
      )}

      {item.submissionStatus === 'rejected' && (
        <TouchableOpacity
          style={styles.resubmitButton}
          onPress={() => navigation.navigate('SubmitVideo', {campaignId: item.id})}
          activeOpacity={0.8}>
          <Text style={styles.resubmitText}>Resubmit Video →</Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      <FlatList
        data={submissions}
        keyExtractor={item => item.id}
        renderItem={renderSubmissionCard}
        ListHeaderComponent={() => (
          <View style={styles.headerContainer}>
            <Text style={styles.headerTitle}>My Submissions</Text>
            <Text style={styles.headerSubtitle}>
              Track the status of your video submissions
            </Text>

            {/* Stats Overview */}
            <View style={styles.statsContainer}>
              <View style={styles.earningsCard}>
                <Text style={styles.earningsLabel}>Total Earnings</Text>
                <Text style={styles.earningsAmount}>${totalEarnings}</Text>
              </View>
              <View style={styles.statsRow}>
                <View style={[styles.miniStat, {backgroundColor: colors.pendingBg}]}>
                  <Text style={[styles.miniStatNumber, {color: colors.pending}]}>
                    {pendingCount}
                  </Text>
                  <Text style={styles.miniStatLabel}>Pending</Text>
                </View>
                <View style={[styles.miniStat, {backgroundColor: colors.successBg}]}>
                  <Text style={[styles.miniStatNumber, {color: colors.success}]}>
                    {approvedCount}
                  </Text>
                  <Text style={styles.miniStatLabel}>Approved</Text>
                </View>
                <View style={[styles.miniStat, {backgroundColor: colors.errorBg}]}>
                  <Text style={[styles.miniStatNumber, {color: colors.error}]}>
                    {rejectedCount}
                  </Text>
                  <Text style={styles.miniStatLabel}>Rejected</Text>
                </View>
              </View>
            </View>
          </View>
        )}
        ListEmptyComponent={() => (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>📭</Text>
            <Text style={styles.emptyTitle}>No Submissions Yet</Text>
            <Text style={styles.emptyText}>
              Browse active campaigns and submit your first video to start earning
            </Text>
          </View>
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerContainer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  headerTitle: {
    color: colors.textPrimary,
    fontSize: fontSize.xxxl,
    fontWeight: fontWeight.extrabold,
    letterSpacing: -0.5,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    color: colors.textTertiary,
    fontSize: fontSize.md,
    marginBottom: spacing.xl,
  },

  // Stats
  statsContainer: {
    gap: spacing.md,
  },
  earningsCard: {
    backgroundColor: colors.primary + '15',
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.primary + '30',
  },
  earningsLabel: {
    color: colors.primaryLight,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: spacing.xs,
  },
  earningsAmount: {
    color: colors.primaryLight,
    fontSize: fontSize.display,
    fontWeight: fontWeight.extrabold,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  miniStat: {
    flex: 1,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: 'center',
  },
  miniStatNumber: {
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.extrabold,
  },
  miniStatLabel: {
    color: colors.textTertiary,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    marginTop: 2,
  },

  // Cards
  card: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.xl,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.xl,
    paddingBottom: spacing.md,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
  },
  brandIcon: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandEmoji: {
    fontSize: 22,
  },
  brandInfo: {
    flex: 1,
  },
  brandName: {
    color: colors.textSecondary,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
  },
  campaignTitle: {
    color: colors.textPrimary,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
  },
  cardDetails: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xl,
    gap: spacing.sm,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    color: colors.textTertiary,
    fontSize: fontSize.sm,
  },
  detailValue: {
    color: colors.textPrimary,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
  },
  urlValue: {
    color: colors.primaryLight,
    fontSize: fontSize.sm,
    maxWidth: '60%',
  },

  // Approved banner
  approvedBanner: {
    backgroundColor: colors.successBg,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
  },
  approvedText: {
    color: colors.success,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    textAlign: 'center',
  },

  // Resubmit button
  resubmitButton: {
    backgroundColor: colors.errorBg,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
  },
  resubmitText: {
    color: colors.error,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
  },

  // Empty state
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing.huge,
    paddingHorizontal: spacing.xxxl,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: spacing.lg,
  },
  emptyTitle: {
    color: colors.textPrimary,
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    marginBottom: spacing.sm,
  },
  emptyText: {
    color: colors.textTertiary,
    fontSize: fontSize.md,
    textAlign: 'center',
    lineHeight: 22,
  },

  listContent: {
    paddingBottom: spacing.huge,
  },
});
