import React, {useEffect, useState} from 'react'
import '../../styles/_campaign.scss'
import {useIntl} from 'react-intl'
import {FilterForLeads} from './FilterForLeads'
import {useNavigate, useParams} from 'react-router-dom'
import {getCampaignDetails, updateCampaign, updateCampaignDetails} from '../../core/_requests'
import {CampaignObject} from '../../core/_models'
import {useTimeUnit} from '../../../../hooks/useTimeUnit'
import {BasicButton} from '../../../widgets/components/UI/BasicButton'
import {Spinner} from '../../../widgets/components/General/Spinner'
import {toast} from 'react-toastify'
import {CampaignSettings} from './CampaignSetting'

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
  const [loader, setLoader] = useState<boolean>(true)

  const getCampaignData = async () => {
    try {
      setLoader(true)
      if (campaignId && isApiCalled) {
        const campaignValue = parseInt(campaignId, 10)
        const {
          data: {success, errors, data},
        } = await getCampaignDetails(campaignValue)
        if (success) {
          setCampaignDataList(data)
          setIsApiCalled(false)
        } else {
          errors.forEach((error: string) => {
            toast.error(formatMessage({id: error}))
          })
        }
      }
      setLoader(false)
    } catch (error: any) {
      setLoader(false)
      console.log(error)
    }
  }

  const updateCampaignData = async () => {
    try {
      if (campaignId) {
        const campaignValue = parseInt(campaignId, 10)
        const {
          data: {success, errors, data},
        } = await updateCampaignDetails(
          campaignValue,
          excludeOtherCampaignLead,
          excludeTeamCampaignLead
        )
        if (success) {
          toast.success(formatMessage({id: 'All Steps Completed successfully'}))
          navigate('/campaigns')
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
    if (isApiCalled && campaignId) {
      getCampaignData()
    }
  }, [campaignDataList, isApiCalled])

  return (
    <>
      {loader ? (
        <Spinner />
      ) : (
        // <div className='card row'>
        //   <div className='card-body'>
        //     <div>
        //       <div>
        //         <h4 className='card-label'>{formatMessage({id: 'You are Done!'})}</h4>
        //       </div>
        //       <div className='row mt-4 mb-4'>
        //         <div className='col-md-6 w-50'>
        //           <div className='d-flex justify-content-start gap-3 summary-box p-4'>
        //             <label className='w-100'>{formatMessage({id: 'Campaign Name'})}</label>
        //             <div className='ms-5'>{campaignDataList?.name}</div>
        //           </div>
        //           <div className='d-flex justify-content-start gap-3 summary-box p-4'>
        //             <label className='w-100'>{formatMessage({id: 'Leads'})}</label>
        //             <div className='ms-5'>{campaignDataList?.leadLists.length}</div>
        //           </div>
        //           <div className='d-flex justify-content-start gap-3 summary-box p-4'>
        //             <label className='w-100'>{formatMessage({id: 'Start Time'})}</label>
        //             <div className='ms-5'>
        //               {getTimeUnit(campaignDataList?.workingHour.startTime)}
        //             </div>
        //           </div>
        //           <div className='d-flex justify-content-start gap-3 summary-box p-4'>
        //             <label className='w-100'>{formatMessage({id: 'End time'})}</label>
        //             <div className='ms-5'>{getTimeUnit(campaignDataList?.workingHour.endTime)}</div>
        //           </div>
        //           <div className='d-flex justify-content-start gap-3 summary-box p-4'>
        //             <label className='w-100'>{formatMessage({id: 'TimeZone'})}</label>
        //             <div className='ms-5'>{campaignDataList?.workingHour.timezone?.title}</div>
        //           </div>
        //           <div className='d-flex justify-content-start gap-3 summary-box p-4'>
        //             <label className='w-100'>{formatMessage({id: 'Workflow'})}</label>
        //             <div className='ms-5'>{campaignDataList?.workflow.name}</div>
        //           </div>
        //         </div>
        //         <div className='col-md-6 w-50'>
        //           <FilterForLeads
        //             setExcludeOtherCampaignLead={setExcludeOtherCampaignLead}
        //             excludeOtherCampaignLead={excludeOtherCampaignLead}
        //             setExcludeTeamCampaignLead={setExcludeTeamCampaignLead}
        //             excludeTeamCampaignLead={excludeTeamCampaignLead}
        //           />
        //         </div>
        //       </div>
        //     </div>
        //     <div className='d-flex flex-stack pt-10'>
        //       <div className='d-flex gap-6 justify-content-end w-100'>
        //         <BasicButton
        //           buttonText={formatMessage({id: 'Go Back'})}
        //           onClick={prevStep}
        //           height='40px'
        //           border='1px solid #4776E6'
        //           color='white'
        //           textColor='#4776E6'
        //           padding='12px 24px'
        //         />

        //         <BasicButton
        //           buttonText={formatMessage({id: 'Save Changes'})}
        //           onClick={updateCampaignData}
        //           height='40px'
        //           border='1px solid #ff8f55'
        //           color='#ff8f55'
        //           textColor='white'
        //           padding='12px 24px'
        //         />

        //         <BasicButton
        //           buttonText={formatMessage({id: 'Discard'})}
        //           onClick={() => navigate('/updates/templates')}
        //           height='40px'
        //           border='1px solid #4776E6'
        //           color='white'
        //           textColor='#4776E6'
        //           padding='12px 24px'
        //         />
        //       </div>
        //     </div>
        //   </div>
        // </div>

        <div className='w-100'>
          <div className='font-size-20 fw-bold pb-4'>{formatMessage({id: 'Settings'})}</div>
          <CampaignSettings
            campaignName={campaignDataList?.name}
            totalLeadsCount={campaignDataList?.leadLists.length}
            excludeOtherCampaignLead={excludeOtherCampaignLead}
            excludeTeamCampaignLead={excludeTeamCampaignLead}
            workingHour={campaignDataList?.workingHour}
            workflowName={campaignDataList?.workflow.name}
            isCampaignDetails={false}
            name={campaignDataList?.name}
            getCampaignData={getCampaignData}
          />
        </div>
      )}
    </>
  )
}
