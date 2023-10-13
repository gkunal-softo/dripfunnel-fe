import React, {useEffect, useState} from 'react'
import '../../styles/_campaign.scss'
import {AnalyticsRow} from './AnalyticsRow'
import {AnalyticsDataCards} from './AnalyticsDataCards'
import {AnalyticsTabSection} from './AnalyticsTabSection'
import {getCampaign} from '../../core/_requests'
import {useParams} from 'react-router'
import {campaignObject} from '../../core/_models'

export const CampaignAnalyticsSection = () => {
  const [campaignData, setCampaignData] = useState<campaignObject>()
  const {campaignId} = useParams()

  const getCampaignDetails = async () => {
    try {
      if (campaignId) {
        const campaignValue = parseInt(campaignId, 10)
        const {
          data: {success, errors, data},
        } = await getCampaign(campaignValue)
        setCampaignData(data)
      }
    } catch (error: any) {
      console.log(error)
    }
  }

  useEffect(() => {
    getCampaignDetails()
  }, [])

  return (
    <>
      <div className=' table-responsive'>
        <table className='table table-hover campaigns-table p-5'>
          <AnalyticsRow
            key='1'
            name={campaignData?.name ?? 'New'}
            progressPercent='25'
            listOfLeads='2'
            allLeads='298'
            acceptanceRate='0'
            replyRate='0'
            createdAtDate='Sep 26, 2023'
          />
          <AnalyticsDataCards />
        </table>
      </div>
      <div className='bg-white'>
        <AnalyticsTabSection
          campaignName={campaignData?.name}
          excludeOtherCampaignLead={campaignData?.excludeOtherCampaignLead}
          excludeTeamCampaignLead={campaignData?.excludeTeamCampaignLead}
        />
      </div>
    </>
  )
}
