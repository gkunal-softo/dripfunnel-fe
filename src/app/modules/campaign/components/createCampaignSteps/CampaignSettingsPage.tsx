import React, {useEffect, useState} from 'react'
import '../../styles/_campaign.scss'
import {useIntl} from 'react-intl'
import {FilterForLeads} from './FilterForLeads'
import {useNavigate, useParams} from 'react-router-dom'
import {getCampaignDetails, updateCampaign} from '../../core/_requests'
import {CampaignObject} from '../../core/_models'
import {useTimeUnit} from '../../../../hooks/useTimeUnit'

export const CampaignSettingsPage = ({
  prevStep,
  submitStep,
  isApiCalled,
  setIsApiCalled,
}: {
  prevStep: any
  submitStep: any
  isApiCalled: boolean
  setIsApiCalled: any
}) => {
  const {formatMessage} = useIntl()
  const navigate = useNavigate()
  const {campaignId} = useParams()
  const [campaignDataList, setCampaignDataList] = useState<CampaignObject>()
  const [excludeTeamCampaignLead, setExcludeTeamCampaignLead] = useState<boolean>(false)
  const [excludeOtherCampaignLead, setExcludeOtherCampaignLead] = useState<boolean>(false)
  const {getTimeUnit} = useTimeUnit()
  console.log(campaignId, ' campaignid', isApiCalled, ' iscall')
  const getCampaignData = async () => {
    try {
      if (campaignId && isApiCalled) {
        const campaignValue = parseInt(campaignId, 10)
        const {
          data: {success, errors, data},
        } = await getCampaignDetails(campaignValue)
        console.log(data, ' campaign data')
        if (success) {
          setCampaignDataList(data)
          setIsApiCalled(false)
        }
      }
    } catch (error: any) {
      console.log(error)
    }
  }

  const updateCampaignData = async () => {
    try {
      if (campaignId) {
        const campaignValue = parseInt(campaignId, 10)
        const {
          data: {success, errors, data},
        } = await updateCampaign(campaignValue, excludeOtherCampaignLead, excludeTeamCampaignLead)
        if (success) {
          navigate('/campaigns')
        }
      }
    } catch (error: any) {}
  }

  useEffect(() => {
    if (isApiCalled && campaignId) {
      getCampaignData()
    }
  }, [campaignDataList, isApiCalled])

  return (
    <>
      <div className='card row'>
        <div className='card-body'>
          <div>
            <div>
              <h4 className='card-label'>{formatMessage({id: 'You are Done!'})}</h4>
            </div>

            <div className='row mt-4 mb-4'>
              <div className='col-md-6 w-50'>
                <div className='d-flex justify-content-start gap-3 summary-box p-4'>
                  <label className='w-100'>{formatMessage({id: 'Campaign Name'})}</label>
                  <div className='ms-5'>{campaignDataList?.name}</div>
                </div>
                <div className='d-flex justify-content-start gap-3 summary-box p-4'>
                  <label className='w-100'>{formatMessage({id: 'Leads'})}</label>
                  <div className='ms-5'>{campaignDataList?.leadLists.length}</div>
                </div>
                <div className='d-flex justify-content-start gap-3 summary-box p-4'>
                  <label className='w-100'>{formatMessage({id: 'Start Time'})}</label>
                  <div className='ms-5'>{getTimeUnit(campaignDataList?.workingHour.startTime)}</div>
                </div>
                <div className='d-flex justify-content-start gap-3 summary-box p-4'>
                  <label className='w-100'>{formatMessage({id: 'End time'})}</label>
                  <div className='ms-5'>{getTimeUnit(campaignDataList?.workingHour.endTime)}</div>
                </div>
                <div className='d-flex justify-content-start gap-3 summary-box p-4'>
                  <label className='w-100'>{formatMessage({id: 'TimeZone'})}</label>
                  <div className='ms-5'>{campaignDataList?.workingHour.timezone.title}</div>
                </div>
                <div className='d-flex justify-content-start gap-3 summary-box p-4'>
                  <label className='w-100'>{formatMessage({id: 'Workflow'})}</label>
                  <div className='ms-5'>{campaignDataList?.workflow.name}</div>
                </div>
              </div>
              <div className='col-md-6 w-50'>
                <FilterForLeads
                  setExcludeOtherCampaignLead={setExcludeOtherCampaignLead}
                  excludeOtherCampaignLead={excludeOtherCampaignLead}
                  setExcludeTeamCampaignLead={setExcludeTeamCampaignLead}
                  excludeTeamCampaignLead={excludeTeamCampaignLead}
                />
              </div>
            </div>
          </div>
          <div className='d-flex flex-stack pt-10'>
            <div className='d-flex gap-6 justify-content-end w-100'>
              <button
                type='button'
                className='btn btn-lg btn-light me-3 w-md-auto w-50 border font-size-13 font-weight-400'
                // data-kt-stepper-action='previous'
                onClick={prevStep}
              >
                {formatMessage({id: 'Go Back'})}
              </button>

              <button
                type='button'
                className='btn btn-primary text-white fw-bold w-md-auto w-50 font-size-13 font-weight-400'
                onClick={updateCampaignData}
              >
                {formatMessage({id: 'Save & Launch'})}
              </button>
              <button
                type='button'
                className='border border-primary btn text-primary w-md-auto w-50 font-size-13 font-weight-400'
                onClick={() => navigate('/updates/templates')}
              >
                {formatMessage({id: 'Discard'})}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
