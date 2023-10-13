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

export const AnalyticsTabSection = ({
  campaignName,
  excludeOtherCampaignLead,
  excludeTeamCampaignLead,
}: {
  campaignName: string | undefined
  excludeOtherCampaignLead: boolean | undefined
  excludeTeamCampaignLead: boolean | undefined
}) => {
  const {formatMessage} = useIntl()
  const [key, setKey] = useState(1)
  const [campaignDataList, setCampaignDataList] = useState<CampaignObject>()
  const {campaignId} = useParams()
  const [workFlowSteps, setWorkFlowSteps] = useState()

  // console.log("============================222===============================")
  // console.log(excludeOtherCampaignLead," other ",excludeTeamCampaignLead ," team")
  // console.log("============================222===============================")

  const getCampaignData = async () => {
    try {
      if (campaignId) {
        const campaignValue = parseInt(campaignId, 10)
        const {
          data: {success, errors, data},
        } = await getCampaignDetails(campaignValue)
        if (success) {
          setCampaignDataList(data)
          setWorkFlowSteps(data?.workflow?.workflowSteps?.workflowSteps)
        }
      }
    } catch (error: any) {
      console.log(error)
    }
  }

  useEffect(() => {
    getCampaignData()
  }, [])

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
            <TreeDiagram workflowSteps={workFlowSteps} userIdValue={campaignDataList?.userId} />
          </div>
        </Tab>

        <Tab title={formatMessage({id: 'Activity Logs'})} className='mr-3 mt-2'>
          <div className='mt-4'>
            <ActivityLogs />
          </div>
        </Tab>

        <Tab title={formatMessage({id: 'Settings'})} className='mr-3 mt-2'>
          <div className='mt-4'>
            <SettingsAnalyticsPage
              campaignName={campaignName}
              excludeOtherCampaignLeadValue={excludeOtherCampaignLead}
              excludeTeamCampaignLeadValue={excludeTeamCampaignLead}
            />
          </div>
        </Tab>
      </Tabs>
    </>
  )
}
