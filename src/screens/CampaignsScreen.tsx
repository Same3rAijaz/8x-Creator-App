import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  StatusBar,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {colors, fontSize, fontWeight, spacing} from '../theme/colors';
import {useCampaigns} from '../store/CampaignContext';
import {CampaignCard} from '../components/CampaignCard';
import type {RootStackParamList} from '../navigation/types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const CampaignsScreen: React.FC = () => {
  const {campaigns} = useCampaigns();
  const navigation = useNavigation<NavigationProp>();

  const activeCampaigns = campaigns.filter(c => c.deadlineDate > new Date());

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      <FlatList
        data={activeCampaigns}
        keyExtractor={item => item.id}
        ListHeaderComponent={() => (
          <View style={styles.headerContainer}>
            <View style={styles.headerTop}>
              <View>
                <Text style={styles.greeting}>Welcome back 👋</Text>
                <Text style={styles.headerTitle}>Active Campaigns</Text>
              </View>
              <View style={styles.campaignCount}>
                <Text style={styles.countNumber}>{activeCampaigns.length}</Text>
                <Text style={styles.countLabel}>Active</Text>
              </View>
            </View>
            <Text style={styles.subtitle}>
              Browse and submit content for brand partnerships
            </Text>
          </View>
        )}
        renderItem={({item}) => (
          <CampaignCard
            campaign={item}
            onPress={() =>
              navigation.navigate('CampaignDetail', {campaignId: item.id})
            }
          />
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
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  greeting: {
    color: colors.textSecondary,
    fontSize: fontSize.md,
    fontWeight: fontWeight.medium,
    marginBottom: spacing.xs,
  },
  headerTitle: {
    color: colors.textPrimary,
    fontSize: fontSize.xxxl,
    fontWeight: fontWeight.extrabold,
    letterSpacing: -0.5,
  },
  campaignCount: {
    backgroundColor: colors.primary + '20',
    borderRadius: 16,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  countNumber: {
    color: colors.primaryLight,
    fontSize: fontSize.xl,
    fontWeight: fontWeight.extrabold,
  },
  countLabel: {
    color: colors.primaryLight,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  subtitle: {
    color: colors.textTertiary,
    fontSize: fontSize.md,
    lineHeight: 22,
  },
  listContent: {
    paddingBottom: spacing.huge,
  },
});
