import React, {useEffect, useState} from 'react'
import '../../styles/_campaign.scss'
import {useIntl} from 'react-intl'
import {FilterForLeads} from '../createCampaignSteps/FilterForLeads'
import {BasicButton} from '../../../widgets/components/UI/BasicButton'
import {useNavigate, useParams} from 'react-router'
import {updateCampaign, updateCampaignDetails} from '../../core/_requests'
import {toast} from 'react-toastify'

export const SettingsAnalyticsPage = ({
  campaignName,
  excludeOtherCampaignLeadValue,
  excludeTeamCampaignLeadValue,
  getCampaignData,
  totalLeadsCount,
}: {
  campaignName: string | undefined
  excludeOtherCampaignLeadValue: boolean | undefined
  excludeTeamCampaignLeadValue: boolean | undefined
  getCampaignData: () => Promise<void>
  totalLeadsCount: number | undefined
}) => {
  const {formatMessage} = useIntl()
  const {campaignId} = useParams()
  const [excludeTeamCampaignLead, setExcludeTeamCampaignLead] = useState<boolean | undefined>()
  const [excludeOtherCampaignLead, setExcludeOtherCampaignLead] = useState<boolean | undefined>()
  const [isClicked, setIsClicked] = useState<boolean>(false)
  const [name, setName] = useState<string>()

  console.log(excludeTeamCampaignLeadValue, ' ttttt ', excludeOtherCampaignLeadValue, ' ooooo ')

  useEffect(() => {
    if (excludeTeamCampaignLeadValue) {
      setExcludeTeamCampaignLead(excludeTeamCampaignLeadValue)
    }
    if (excludeOtherCampaignLeadValue) {
      setExcludeOtherCampaignLead(excludeOtherCampaignLeadValue)
    }
  }, [excludeTeamCampaignLeadValue, excludeOtherCampaignLeadValue])

  const updateCampaignData = async () => {
    try {
      if (campaignId) {
        const campaignValue = parseInt(campaignId, 10)
        const {
          data: {success, errors, data},
        } = await updateCampaignDetails(
          campaignValue,
          excludeOtherCampaignLead,
          excludeTeamCampaignLead,
          name
        )
        if (success) {
          getCampaignData()
          toast.success(formatMessage({id: 'Campaign details updated successfully'}))
        } else {
          errors.forEach((error: string) => {
            toast.error(formatMessage({id: error}))
          })
        }
      }
    } catch (error: any) {
      console.log(error)
    }
  }

  useEffect(() => {
    setName(campaignName)
  }, [campaignName])

  return (
    <>
      <div className='card row'>
        <div className='card-body'>
          <div>
            <div className='row mb-4'>
              <div className='col-md-6 w-50 mt-5'>
                <div className='d-flex justify-content-start gap-3  p-4'>
                  <label className='w-100'>{formatMessage({id: 'Campaign Name'})}</label>
                  <input
                    type='text'
                    value={name}
                    defaultValue={name}
                    className='change-value-box'
                    onChange={(e) => {
                      setIsClicked(true)
                      setName(e.target.value)
                    }}
                  />
                </div>
                <div className='d-flex justify-content-start gap-3  p-4'>
                  <label className='w-100'>{formatMessage({id: 'Leads'})}</label>
                  <input
                    type='text'
                    value={totalLeadsCount}
                    className='change-value-box'
                    disabled={true}
                  />
                </div>
              </div>
              <div className='col-md-6 w-50'>
                <FilterForLeads
                  setExcludeOtherCampaignLead={setExcludeOtherCampaignLead}
                  excludeOtherCampaignLead={excludeOtherCampaignLead}
                  setExcludeTeamCampaignLead={setExcludeTeamCampaignLead}
                  excludeTeamCampaignLead={excludeTeamCampaignLead}
                  setIsClicked={setIsClicked}
                  isSetting={true}
                />
              </div>
            </div>
          </div>
          <div className='d-md-flex justify-content-end button-margin me-10'>
            <div className='d-flex gap-6 justify-content-end w-100'>
              <BasicButton
                buttonText={formatMessage({id: 'Save Changes'})}
                onClick={updateCampaignData}
                height='44px'
                border='1px solid #ff8f55'
                color='#ff8f55'
                textColor='white'
                padding='12px 24px'
                disabled={!isClicked}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
