import React, {useEffect, useState} from 'react'
import '../../styles/_campaign.scss'
import {AnalyticsRow} from './AnalyticsRow'
import {AnalyticsDataCards} from './AnalyticsDataCards'
import {AnalyticsTabSection} from './AnalyticsTabSection'
import {getCampaignDetails} from '../../core/_requests'
import {useParams} from 'react-router'
import {CampaignObject} from '../../core/_models'
import {Spinner} from '../../../widgets/components/General/Spinner'
import {useNavigate} from 'react-router-dom'
import {useAuth} from '../../../../../../src/app/modules/auth/core/Auth'
import {useIntl} from 'react-intl'
import {toast} from 'react-toastify'

export const CampaignAnalyticsSection = () => {
  const [campaignData, setCampaignData] = useState<CampaignObject>()
  const navigate = useNavigate()
  const {setStepperIndex} = useAuth()
  const {campaignId} = useParams()
  const [loader, setLoader] = useState<boolean>(false)
  const {formatMessage} = useIntl()

  const getCampaignData = async () => {
    try {
      if (campaignId) {
        const campaignValue = parseInt(campaignId, 10)
        const {
          data: {success, errors, data},
        } = await getCampaignDetails(campaignValue)
        if (success) {
          if (data.leadLists.length === 0) {
            setStepperIndex(1)
            navigate(`/campaigns/create-flow/${campaignValue}`)
          } else if (data.workflow === null) {
            setStepperIndex(2)
            navigate(`/campaigns/create-flow/${campaignValue}`)
          } else if (data.workingHour === null) {
            setStepperIndex(3)
            navigate(`/campaigns/create-flow/${campaignValue}`)
          }
          setCampaignData(data)
        } else {
          errors.forEach((error: string) => {
            toast.error(formatMessage({id: error}))
          })
        }
      } else {
        toast.error(formatMessage({id: 'Campaign id not found'}))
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
          <div className='table-responsive bar'>
            <table className='table table-hover campaigns-table'>
              <AnalyticsRow
                key='1'
                data={campaignData}
                progressPercent='25'
                listOfLeads='2'
                allLeads='298'
                acceptanceRate='0'
                replyRate='0'
                createdAtDate='Sep 26, 2023'
                getCampaignData={getCampaignData}
              />
              <AnalyticsDataCards />
            </table>
          </div>
          <div className='bg-white card'>
            <AnalyticsTabSection campaignData={campaignData} getCampaignData={getCampaignData} />
          </div>
        </>
      )}
    </>
  )
}
