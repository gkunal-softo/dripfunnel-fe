import React, {useEffect, useState} from 'react'
import {useIntl} from 'react-intl'
import {toAbsoluteUrl} from '../../../../_metronic/helpers'
import '../styles/_campaign.scss'
import {useNavigate} from 'react-router-dom'
import {campaignStatus} from '../core/_constants'
import {updateStatusActiveToInactive, updateStatusInactiveToActive} from '../core/_requests'
import {toast} from 'react-toastify'
import OutsideClickHandler from 'react-outside-click-handler'
import {CampaignDropdown} from './CampaignDropdown'

export const CampaignListTableBody = ({
  key,
  name,
  campaignId,
  progressPercent,
  listOfLeads,
  allLeads,
  acceptanceRate,
  replyRate,
  createdAtDate,
  status,
  getCampaignsList,
  leadlistCount,
  totalLeadsCount,
}: {
  key: number
  name: string
  campaignId: number
  progressPercent: string
  listOfLeads: string
  allLeads: string
  acceptanceRate: string
  replyRate: string
  createdAtDate: string
  status: string
  getCampaignsList: () => void
  leadlistCount: number | undefined
  totalLeadsCount: number | undefined
}) => {
  const {formatMessage} = useIntl()
  const navigate = useNavigate()
  // useStates
  const [isToggled, setIsToggled] = useState<boolean>(
    status === campaignStatus.DRAFT || status === campaignStatus.INACTIVE ? false : true
  )
  const [isOpenCampaignOptions, setIsOpenCampaignOptions] = useState<boolean>(false)

  const updateActiveToInactive = async (campaignId: number) => {
    try {
      const {
        data: {success, errors, data},
      } = await updateStatusActiveToInactive(campaignId)
      if (success) {
        toast.success(formatMessage({id: 'Campaign updated successfully'}))
        getCampaignsList()
        setIsToggled(false)
      } else {
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      console.log(err)
    }
  }

  const updateInactiveToActive = async (campaignId: number) => {
    try {
      const {
        data: {success, errors, data},
      } = await updateStatusInactiveToActive(campaignId)
      if (success) {
        toast.success(formatMessage({id: 'Campaign updated successfully'}))
        getCampaignsList()
        setIsToggled(true)
      } else {
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      console.log(err)
    }
  }
  const toggle = (status: string) => {
    if (status === campaignStatus.DRAFT) {
      setIsToggled(false)
    } else if (status === campaignStatus.INACTIVE) {
      updateInactiveToActive(campaignId)
    } else {
      updateActiveToInactive(campaignId)
    }
  }

  return (
    <>
      <tbody key={key}>
        <tr className='bg-white position-relative'>
          <td>
            <div
              className='d-flex justify-content-md-start cursor-pointer'
              onClick={() => navigate(`${campaignId}`)}
            >
              <img
                className='me-3'
                src={toAbsoluteUrl('/media/icons/investor/dummy_profile_user.svg')}
                height='55px'
                width='55px'
              />
              <div>
                {' '}
                <p className='table-body-dynamic-text'>{name}</p>
                <div className='col-md-10 h-6px progress  w-90'>
                  <div
                    className='progress-bar'
                    role='progressbar'
                    style={{
                      width: `${progressPercent}%`,
                    }}
                  ></div>
                </div>
                <p className='progress-bar-text'>68</p>
              </div>
            </div>
          </td>
          <td>
            <div className='d-flex justify-content-md-start mb-0'>
              <img
                className='mt-n4 me-2'
                src={toAbsoluteUrl('/media/icons/investor/hamburger.svg')}
              />
              <p className='fw-bold table-body-dynamic-text'>{leadlistCount}</p>
            </div>
            <p className='mt-n2 table-body-fix-text'>{formatMessage({id: 'Lists of leads'})}</p>
          </td>
          <td>
            <div className='d-flex justify-content-md-start'>
              <img
                className='me-2'
                src={toAbsoluteUrl('/media/icons/investor/user_icon_with_background.svg')}
                height='20px '
                width='20px'
              />
              <p className='fw-bold table-body-dynamic-text'>{totalLeadsCount}</p>
            </div>
            <p className='mt-n2 table-body-fix-text'>{formatMessage({id: 'All leads'})}</p>
          </td>
          <td>
            <p className='fw-bold'>{acceptanceRate}%</p>
            <p className='mt-n2 table-body-fix-text'>{formatMessage({id: 'Acceptance rate'})}</p>
          </td>
          <td>
            <p className='fw-bold'>{replyRate}%</p>
            <p className='mt-n2 table-body-fix-text'>{formatMessage({id: 'Reply rate'})}</p>
          </td>
          <td>
            <p className='table-body-fix-text'>{createdAtDate}</p>
            <p className='mt-n2 table-body-fix-text'>{formatMessage({id: 'Created'})}</p>
          </td>
          <td>
            <div className='d-flex justify-content-md-start'>
              <p className='me-5 mt-n2 fw-bold active-text'>
                {isToggled ? 'Active' : 'Not active'}
              </p>
              <OutsideClickHandler onOutsideClick={() => setIsOpenCampaignOptions(false)}>
                <div
                  className=''
                  onClick={() => {
                    setIsOpenCampaignOptions(!isOpenCampaignOptions)
                  }}
                >
                  {' '}
                  <img
                    src={toAbsoluteUrl('/media/icons/investor/threeDots.svg')}
                    height='15px'
                    width='15px'
                    className='mt-4'
                  />
                </div>
                <CampaignDropdown
                  isOpenCampaignOptions={isOpenCampaignOptions}
                  campaignId={campaignId}
                  status={status}
                  getCampaignsList={getCampaignsList}
                  textMessage={formatMessage({
                    id: 'Are you sure you want to delete this campaign?',
                  })}
                  headingMessage={formatMessage({
                    id: 'Delete Campaign',
                  })}
                />
              </OutsideClickHandler>
            </div>
            <div
              className={`toggle-button ${isToggled ? 'active' : 'not-active'} mt-n2`}
              onClick={() => toggle(status)}
            >
              <div className='slider'></div>
            </div>
          </td>
        </tr>
      </tbody>
    </>
  )
}
