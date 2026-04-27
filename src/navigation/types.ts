import type {NativeStackScreenProps} from '@react-navigation/native-stack';

export type RootStackParamList = {
  MainTabs: undefined;
  CampaignDetail: {campaignId: string};
  SubmitVideo: {campaignId: string};
};

export type MainTabsParamList = {
  Campaigns: undefined;
  MySubmissions: undefined;
  Profile: undefined;
};

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;
