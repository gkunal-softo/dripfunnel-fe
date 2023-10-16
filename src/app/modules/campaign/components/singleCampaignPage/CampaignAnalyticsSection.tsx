import React, {useEffect, useState} from 'react'
import '../../styles/_campaign.scss'
import {AnalyticsRow} from './AnalyticsRow'
import {AnalyticsDataCards} from './AnalyticsDataCards'
import {AnalyticsTabSection} from './AnalyticsTabSection'
import {getCampaign} from '../../core/_requests'
import {useParams} from 'react-router'
import {campaignObject} from '../../core/_models'
import {Spinner} from '../../../widgets/components/General/Spinner'

export const CampaignAnalyticsSection = () => {
  const [campaignData, setCampaignData] = useState<campaignObject>()
  const {campaignId} = useParams()
  const [loader, setLoader] = useState<boolean>(false)

  const getCampaignDetails = async () => {
    try {
      setLoader(true)
      if (campaignId) {
        const campaignValue = parseInt(campaignId, 10)
        const {
          data: {success, errors, data},
        } = await getCampaign(campaignValue)
        if (success) {
          setCampaignData(data)
          setLoader(false)
        }
      }
    } catch (error: any) {
      setLoader(false)
      console.log(error)
    }
  }

  useEffect(() => {
    getCampaignDetails()
  }, [])

  return (
    <>
      {loader ? (
        <Spinner />
      ) : (
        <>
          {' '}
          <div className=' table-responsive'>
            <table className='table table-hover campaigns-table p-5'>
              <AnalyticsRow
                key='1'
                data={campaignData}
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
      )}
    </>
  )
}
