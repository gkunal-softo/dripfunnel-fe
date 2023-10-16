import React, {useEffect, useState} from 'react'
import '../../styles/_campaign.scss'
import {useIntl} from 'react-intl'
import Tabs, {Tab} from 'react-best-tabs'
import {SettingsAnalyticsPage} from './SettingsAnalyticsPage'
import {AudiencePageAnalytics} from './AudiencePageAnalytics'
import TreeDiagram from '../../../template/components/TreeStructure'
import {ActivityLogs} from './ActivityLogs'
import {CampaignObject} from '../../core/_models'
import {useParams} from 'react-router-dom'
import {getCampaignDetails} from '../../core/_requests'
import {timeZone} from '../../core/models/_timeZone'
import {UpdateTimePreferences} from './UpdateTimePreferences'

export const AnalyticsTabSection = ({campaignData}: {campaignData: CampaignObject | undefined}) => {
  const {formatMessage} = useIntl()
  const [key, setKey] = useState(1)

  console.log(campaignData, ' campaign')

  return (
    <>
      <Tabs
        activeTab={1}
        className='font-size-13'
        ulClassName='text-muted  dark-border setting-tabs'
        activityClassName='bg-primary'
        onClick={(event, tab) => setKey(tab)}
      >
        {
          <Tab title={formatMessage({id: 'Audience'})} className={`mr-3 mt-2`}>
            <div className='mt-4'>
              <AudiencePageAnalytics />
            </div>
          </Tab>
        }
        <Tab title={formatMessage({id: 'Workflow'})} className={`mr-3 mt-2`}>
          <div className='mt-4'>
            <TreeDiagram
              workflowSteps={campaignData?.workflow.workflowSteps}
              userIdValue={campaignData?.userId}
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
              workingHourIdValue={campaignData?.workingHour.workingHourId}
              startTimeValue={campaignData?.workingHour.startTime}
              endTimeValue={campaignData?.workingHour.endTime}
              timezoneValue={campaignData?.workingHour.timezone}
              includeWeekEndsValue={campaignData?.workingHour?.includeWeekEnds}
            />
          </div>
        </Tab>
        <Tab title={formatMessage({id: 'Settings'})} className='mr-3 mt-2'>
          <div className='mt-4'>
            <SettingsAnalyticsPage
              campaignName={campaignData?.name}
              excludeOtherCampaignLeadValue={campaignData?.excludeOtherCampaignLead}
              excludeTeamCampaignLeadValue={campaignData?.excludeTeamCampaignLead}
            />
          </div>
        </Tab>
      </Tabs>
    </>
  )
}
