import React, {useEffect, useState} from 'react'
import '../../styles/_campaign.scss'
import {useIntl} from 'react-intl'
import Tabs, {Tab} from 'react-best-tabs'
import {SettingsAnalyticsPage} from './SettingsAnalyticsPage'
import {AudiencePageAnalytics} from './AudiencePageAnalytics'
import TreeDiagram from '../../../template/components/TreeStructure'
import {ActivityLogs} from './ActivityLogs'
import {CampaignObject} from '../../core/_models'
import {UpdateTimePreferences} from './UpdateTimePreferences'

export const AnalyticsTabSection = ({
  campaignData,
  getCampaignData,
}: {
  campaignData: CampaignObject | undefined
  getCampaignData: () => Promise<void>
}) => {
  const {formatMessage} = useIntl()
  const [key, setKey] = useState(1)

  console.log(campaignData, ' camp')

  return (
    <>
      <Tabs
        activeTab={1}
        className='font-size-13 px-8'
        ulClassName='text-muted  dark-border setting-tabs'
        activityClassName='bg-primary'
        onClick={(event, tab) => setKey(tab)}
      >
        {
          <Tab title={formatMessage({id: 'Audience'})} className={`mr-3 mt-2`}>
            <div className='mt-4'>
              <AudiencePageAnalytics leadListCountValue={campaignData?.leadLists.length} />
            </div>
          </Tab>
        }
        <Tab title={formatMessage({id: 'Workflow'})} className={`mr-3 mt-2`}>
          <div className='mt-4'>
            <TreeDiagram
              workflowSteps={campaignData?.workflow?.workflowSteps}
              userIdValue={campaignData?.userId}
              isCampaign={true}
              showDescription={true}
              workflowName={campaignData?.workflow?.name}
            />
          </div>
        </Tab>

        <Tab title={formatMessage({id: 'Activity Logs'})} className='mr-3 mt-2'>
          <div className='mt-4'>
            <ActivityLogs />
          </div>
        </Tab>
        <Tab title={formatMessage({id: 'Working Hours'})} className='mr-3 mt-2'>
          <div className='mt-4'>
            <UpdateTimePreferences
              campaignId={campaignData?.campaignId}
              workingHour={campaignData?.workingHour}
            />
          </div>
        </Tab>
        <Tab title={formatMessage({id: 'Settings'})} className='mr-3 mt-2'>
          <div className='mt-4 m-10'>
            <SettingsAnalyticsPage
              campaignName={campaignData?.name}
              excludeOtherCampaignLeadValue={campaignData?.excludeOtherCampaignLead}
              excludeTeamCampaignLeadValue={campaignData?.excludeTeamCampaignLead}
              getCampaignData={getCampaignData}
              totalLeadsCount={campaignData?.totalLeadsCount}
              workingHour={campaignData?.workingHour}
              workflowName={campaignData?.workflow.name}
            />
          </div>
        </Tab>
      </Tabs>
    </>
  )
}
