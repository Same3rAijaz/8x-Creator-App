import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import {colors, fontSize, fontWeight, spacing, borderRadius} from '../theme/colors';
import {useCampaigns} from '../store/CampaignContext';

export const ProfileScreen: React.FC = () => {
  const {getSubmissions} = useCampaigns();
  const submissions = getSubmissions();
  const approvedCount = submissions.filter(s => s.submissionStatus === 'approved').length;
  const totalEarnings = submissions
    .filter(s => s.submissionStatus === 'approved')
    .reduce((sum, s) => sum + s.payoutPerVideo, 0);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>

        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>SC</Text>
            </View>
            <View style={styles.onlineIndicator} />
          </View>
          <Text style={styles.name}>Sarah Creator</Text>
          <Text style={styles.handle}>@sarahcreates</Text>
          <Text style={styles.bio}>
            Content creator | Beauty & Lifestyle | 50K+ followers
          </Text>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{submissions.length}</Text>
            <Text style={styles.statLabel}>Submissions</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statNumber, {color: colors.success}]}>{approvedCount}</Text>
            <Text style={styles.statLabel}>Approved</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statNumber, {color: colors.primaryLight}]}>
              ${totalEarnings}
            </Text>
            <Text style={styles.statLabel}>Earned</Text>
          </View>
        </View>

        {/* Connected Platforms */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Connected Platforms</Text>
          <View style={styles.platformCard}>
            <View style={styles.platformRow}>
              <Text style={styles.platformIcon}>🎵</Text>
              <View style={styles.platformInfo}>
                <Text style={styles.platformName}>TikTok</Text>
                <Text style={styles.platformHandle}>@sarahcreates</Text>
              </View>
              <View style={styles.connectedBadge}>
                <Text style={styles.connectedText}>Connected</Text>
              </View>
            </View>
          </View>
          <View style={styles.platformCard}>
            <View style={styles.platformRow}>
              <Text style={styles.platformIcon}>📸</Text>
              <View style={styles.platformInfo}>
                <Text style={styles.platformName}>Instagram</Text>
                <Text style={styles.platformHandle}>@sarah.creates</Text>
              </View>
              <View style={styles.connectedBadge}>
                <Text style={styles.connectedText}>Connected</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Settings Menu */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>
          {[
            {icon: '🔔', label: 'Notifications', value: 'On'},
            {icon: '💳', label: 'Payment Method', value: 'PayPal'},
            {icon: '🌙', label: 'Dark Mode', value: 'Always'},
            {icon: '📝', label: 'Content Preferences', value: ''},
            {icon: '🔒', label: 'Privacy', value: ''},
            {icon: '❓', label: 'Help & Support', value: ''},
          ].map((item, index) => (
            <TouchableOpacity key={index} style={styles.settingsRow} activeOpacity={0.6}>
              <Text style={styles.settingsIcon}>{item.icon}</Text>
              <Text style={styles.settingsLabel}>{item.label}</Text>
              {item.value ? (
                <Text style={styles.settingsValue}>{item.value}</Text>
              ) : null}
              <Text style={styles.settingsChevron}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* App info */}
        <View style={styles.appInfo}>
          <Text style={styles.appName}>8x Creator</Text>
          <Text style={styles.appVersion}>Version 1.0.0</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingBottom: spacing.huge,
  },

  // Profile Header
  profileHeader: {
    alignItems: 'center',
    paddingVertical: spacing.xxxl,
    paddingHorizontal: spacing.lg,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: spacing.lg,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.primaryLight,
  },
  avatarText: {
    color: colors.textPrimary,
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.bold,
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.success,
    borderWidth: 3,
    borderColor: colors.background,
  },
  name: {
    color: colors.textPrimary,
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.bold,
    marginBottom: spacing.xs,
  },
  handle: {
    color: colors.primaryLight,
    fontSize: fontSize.md,
    fontWeight: fontWeight.medium,
    marginBottom: spacing.sm,
  },
  bio: {
    color: colors.textSecondary,
    fontSize: fontSize.md,
    textAlign: 'center',
    lineHeight: 22,
  },

  // Stats Grid
  statsGrid: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
    marginBottom: spacing.xxxl,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  statNumber: {
    color: colors.textPrimary,
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.extrabold,
    marginBottom: 2,
  },
  statLabel: {
    color: colors.textTertiary,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },

  // Sections
  section: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xxl,
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    marginBottom: spacing.md,
  },

  // Platform Cards
  platformCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.sm,
  },
  platformRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  platformIcon: {
    fontSize: 28,
  },
  platformInfo: {
    flex: 1,
  },
  platformName: {
    color: colors.textPrimary,
    fontSize: fontSize.md,
    fontWeight: fontWeight.semibold,
  },
  platformHandle: {
    color: colors.textTertiary,
    fontSize: fontSize.sm,
  },
  connectedBadge: {
    backgroundColor: colors.successBg,
    borderRadius: borderRadius.round,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  connectedText: {
    color: colors.success,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
  },

  // Settings
  settingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  settingsIcon: {
    fontSize: 20,
    marginRight: spacing.md,
  },
  settingsLabel: {
    color: colors.textPrimary,
    fontSize: fontSize.md,
    fontWeight: fontWeight.medium,
    flex: 1,
  },
  settingsValue: {
    color: colors.textTertiary,
    fontSize: fontSize.sm,
    marginRight: spacing.sm,
  },
  settingsChevron: {
    color: colors.textTertiary,
    fontSize: fontSize.xl,
    fontWeight: fontWeight.regular,
  },

  // App Info
  appInfo: {
    alignItems: 'center',
    paddingVertical: spacing.xxl,
  },
  appName: {
    color: colors.textTertiary,
    fontSize: fontSize.md,
    fontWeight: fontWeight.semibold,
  },
  appVersion: {
    color: colors.textTertiary,
    fontSize: fontSize.sm,
    marginTop: 2,
  },
});
