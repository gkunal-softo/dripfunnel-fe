import React, {useEffect, useState} from 'react'
import '../../styles/_campaign.scss'
import {useIntl} from 'react-intl'
import {FilterForLeads} from '../createCampaignSteps/FilterForLeads'
import {BasicButton} from '../../../widgets/components/UI/BasicButton'
import {useParams} from 'react-router'
import {updateCampaignDetails} from '../../core/_requests'
import {toast} from 'react-toastify'
import {CampaignSettings} from '../createCampaignSteps/CampaignSetting'
import {workingHour} from '../../core/_models'

export const SettingsAnalyticsPage = ({
  campaignName,
  excludeOtherCampaignLeadValue,
  excludeTeamCampaignLeadValue,
  getCampaignData,
  totalLeadsCount,
  workingHour,
  workflowName,
}: {
  campaignName: string | undefined
  excludeOtherCampaignLeadValue: boolean | undefined
  excludeTeamCampaignLeadValue: boolean | undefined
  getCampaignData: () => Promise<void>
  totalLeadsCount: number | undefined
  workingHour: workingHour | undefined
  workflowName: string | undefined
}) => {
  const {formatMessage} = useIntl()
  const [excludeTeamCampaignLead, setExcludeTeamCampaignLead] = useState<boolean | undefined>()
  const [excludeOtherCampaignLead, setExcludeOtherCampaignLead] = useState<boolean | undefined>()
  const [name, setName] = useState<string>()

  useEffect(() => {
    if (excludeTeamCampaignLeadValue) {
      setExcludeTeamCampaignLead(excludeTeamCampaignLeadValue)
    }
    if (excludeOtherCampaignLeadValue) {
      setExcludeOtherCampaignLead(excludeOtherCampaignLeadValue)
    }
  }, [excludeTeamCampaignLeadValue, excludeOtherCampaignLeadValue])

  useEffect(() => {
    setName(campaignName)
  }, [campaignName])

  return (
    <>
      <div>
        <div className='font-size-20 fw-bold pb-4'>{formatMessage({id: 'Settings'})}</div>
        <CampaignSettings
          campaignName={campaignName}
          totalLeadsCount={totalLeadsCount}
          setExcludeOtherCampaignLead={setExcludeOtherCampaignLead}
          excludeOtherCampaignLead={excludeOtherCampaignLead}
          setExcludeTeamCampaignLead={setExcludeTeamCampaignLead}
          excludeTeamCampaignLead={excludeTeamCampaignLead}
          workingHour={workingHour}
          workflowName={workflowName}
          isCampaignDetails={true}
          setName={setName}
          name={name}
          isSetting={true}
          getCampaignData={getCampaignData}
        />
      </div>
      {/* <div className='row'>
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
     
      </div> */}
    </>
  )
}
