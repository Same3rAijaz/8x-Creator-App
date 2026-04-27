import React, {createContext, useContext, useState, useCallback} from 'react';
import {campaigns as initialCampaigns, Campaign, SubmissionStatus} from '../data/campaigns';

interface CampaignContextType {
  campaigns: Campaign[];
  getCampaign: (id: string) => Campaign | undefined;
  submitVideo: (campaignId: string, videoUrl: string) => void;
  getSubmissions: () => Campaign[];
}

const CampaignContext = createContext<CampaignContextType | undefined>(undefined);

export const CampaignProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [campaignList, setCampaignList] = useState<Campaign[]>(initialCampaigns);

  const getCampaign = useCallback(
    (id: string) => campaignList.find(c => c.id === id),
    [campaignList],
  );

  const submitVideo = useCallback((campaignId: string, videoUrl: string) => {
    setCampaignList(prev =>
      prev.map(c =>
        c.id === campaignId
          ? {
              ...c,
              submissionStatus: 'pending' as SubmissionStatus,
              submittedUrl: videoUrl,
              submittedAt: new Date().toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              }),
            }
          : c,
      ),
    );
  }, []);

  const getSubmissions = useCallback(
    () => campaignList.filter(c => c.submissionStatus !== 'none'),
    [campaignList],
  );

  return (
    <CampaignContext.Provider value={{campaigns: campaignList, getCampaign, submitVideo, getSubmissions}}>
      {children}
    </CampaignContext.Provider>
  );
};

export const useCampaigns = () => {
  const context = useContext(CampaignContext);
  if (!context) {
    throw new Error('useCampaigns must be used within a CampaignProvider');
  }
  return context;
};
