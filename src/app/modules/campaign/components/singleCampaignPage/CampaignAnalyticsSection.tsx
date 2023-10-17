import React, {useEffect, useState} from 'react'
import '../../styles/_campaign.scss'
import {AnalyticsRow} from './AnalyticsRow'
import {AnalyticsDataCards} from './AnalyticsDataCards'
import {AnalyticsTabSection} from './AnalyticsTabSection'
import {getCampaign, getCampaignDetails} from '../../core/_requests'
import {useParams} from 'react-router'
import {CampaignObject, campaignObject} from '../../core/_models'
import {Spinner} from '../../../widgets/components/General/Spinner'

export const CampaignAnalyticsSection = () => {
  const [campaignData, setCampaignData] = useState<CampaignObject>()
  const {campaignId} = useParams()
  const [loader, setLoader] = useState<boolean>(false)

  const getCampaignData = async () => {
    try {
      if (campaignId) {
        const campaignValue = parseInt(campaignId, 10)
        const {
          data: {success, errors, data},
        } = await getCampaignDetails(campaignValue)
        if (success) {
          setCampaignData(data)
        }
      }
    } catch (error: any) {
      setLoader(false)
      console.log(error)
    }
  }

  useEffect(() => {
    getCampaignData()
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
            <AnalyticsTabSection campaignData={campaignData} getCampaignData={getCampaignData} />
          </div>
        </>
      )}
    </>
  )
}
