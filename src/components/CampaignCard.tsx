import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {colors, fontSize, fontWeight, spacing, borderRadius} from '../theme/colors';
import {StatusBadge} from './StatusBadge';
import type {Campaign} from '../data/campaigns';

interface CampaignCardProps {
  campaign: Campaign;
  onPress: () => void;
}

export const CampaignCard: React.FC<CampaignCardProps> = ({campaign, onPress}) => {
  const daysLeft = Math.max(
    0,
    Math.ceil(
      (campaign.deadlineDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24),
    ),
  );

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}>
      {/* Brand Header */}
      <View style={styles.header}>
        <View style={styles.brandRow}>
          <View style={[styles.brandLogo, {backgroundColor: campaign.brandColor + '20'}]}>
            <Text style={styles.brandEmoji}>{campaign.brandLogo}</Text>
          </View>
          <View style={styles.brandInfo}>
            <Text style={styles.brandName}>{campaign.brand}</Text>
            <Text style={styles.category}>{campaign.category}</Text>
          </View>
        </View>
        {campaign.submissionStatus !== 'none' && (
          <StatusBadge status={campaign.submissionStatus} />
        )}
      </View>

      {/* Campaign Title */}
      <Text style={styles.title}>{campaign.title}</Text>

      {/* Brief Preview */}
      <Text style={styles.briefPreview} numberOfLines={2}>
        {campaign.brief}
      </Text>

      {/* Footer Stats */}
      <View style={styles.footer}>
        <View style={styles.stat}>
          <Text style={styles.payoutLabel}>PAYOUT</Text>
          <Text style={styles.payoutValue}>${campaign.payoutPerVideo}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.stat}>
          <Text style={styles.payoutLabel}>DEADLINE</Text>
          <Text style={[styles.deadlineValue, daysLeft <= 5 && styles.urgentDeadline]}>
            {daysLeft}d left
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.stat}>
          <Text style={styles.payoutLabel}>SPOTS</Text>
          <Text style={styles.spotsValue}>
            {campaign.spotsRemaining}/{campaign.spots}
          </Text>
        </View>
      </View>

      {/* Progress bar for spots */}
      <View style={styles.progressBg}>
        <View
          style={[
            styles.progressFill,
            {
              width: `${((campaign.spots - campaign.spotsRemaining) / campaign.spots) * 100}%`,
              backgroundColor: campaign.brandColor,
            },
          ]}
        />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    // Shadow
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
  },
  brandLogo: {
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
    color: colors.textPrimary,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
  },
  category: {
    color: colors.textTertiary,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 2,
  },
  title: {
    color: colors.textPrimary,
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    marginBottom: spacing.sm,
    lineHeight: 28,
  },
  briefPreview: {
    color: colors.textSecondary,
    fontSize: fontSize.md,
    lineHeight: 22,
    marginBottom: spacing.lg,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundTertiary,
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  divider: {
    width: 1,
    height: 30,
    backgroundColor: colors.border,
  },
  payoutLabel: {
    color: colors.textTertiary,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
    letterSpacing: 1,
    marginBottom: 4,
  },
  payoutValue: {
    color: colors.success,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.extrabold,
  },
  deadlineValue: {
    color: colors.textPrimary,
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
  },
  urgentDeadline: {
    color: colors.error,
  },
  spotsValue: {
    color: colors.textSecondary,
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
  },
  progressBg: {
    height: 3,
    backgroundColor: colors.surfaceBorder,
    borderRadius: borderRadius.round,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: borderRadius.round,
  },
});
