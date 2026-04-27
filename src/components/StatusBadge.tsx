import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {colors, fontSize, fontWeight, spacing, borderRadius} from '../theme/colors';
import type {SubmissionStatus} from '../data/campaigns';

interface StatusBadgeProps {
  status: SubmissionStatus;
  size?: 'sm' | 'md';
}

const statusConfig: Record<
  SubmissionStatus,
  {label: string; color: string; bgColor: string; icon: string}
> = {
  none: {label: 'Open', color: colors.textSecondary, bgColor: colors.surfaceHover, icon: ''},
  pending: {label: 'Pending', color: colors.pending, bgColor: colors.pendingBg, icon: '⏳'},
  approved: {label: 'Approved', color: colors.success, bgColor: colors.successBg, icon: '✅'},
  rejected: {label: 'Rejected', color: colors.error, bgColor: colors.errorBg, icon: '❌'},
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({status, size = 'sm'}) => {
  const config = statusConfig[status];
  const isSmall = size === 'sm';

  return (
    <View style={[styles.badge, {backgroundColor: config.bgColor}, isSmall && styles.badgeSm]}>
      {config.icon ? <Text style={styles.icon}>{config.icon}</Text> : null}
      <Text
        style={[
          styles.label,
          {color: config.color},
          isSmall && styles.labelSm,
        ]}>
        {config.label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.round,
    gap: spacing.xs,
  },
  badgeSm: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  icon: {
    fontSize: fontSize.xs,
  },
  label: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
  },
  labelSm: {
    fontSize: fontSize.xs,
  },
});
