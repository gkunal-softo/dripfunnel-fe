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
import {DateTime} from 'luxon'
import {useDateFormat} from '../../../hooks/useDateFormat'
import {ToolTipUI} from '../../widgets/components/UI/ToolTipUI'
import {useAuth} from '../../auth'
import {useTimeFormat} from '../../../hooks/useTimeFormat'
import {User} from '../core/_models'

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
  checkedValue,
  user,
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
  getCampaignsList: (value?: string) => void
  leadlistCount: number | undefined
  totalLeadsCount: number | undefined
  checkedValue: boolean
  user: User | undefined
}) => {
  const {formatMessage} = useIntl()
  const navigate = useNavigate()
  const {getDateValue} = useDateFormat()
  const {getTimeValue} = useTimeFormat()

  const [isOpenCampaignOptions, setIsOpenCampaignOptions] = useState<boolean>(false)
  const [updateToggle, setUpdateToggle] = useState<boolean>(false)
  const [campaignStatusString, setCampaignStatusString] = useState<string>(status)
  const [showTooltip, setShowTooltip] = useState(false)
  const {setShowBillingModal} = useAuth()

  const updateActiveToInactive = async (campaignId: number) => {
    try {
      setUpdateToggle(true)
      const {
        data: {success, errors, data},
      } = await updateStatusActiveToInactive(campaignId)
      if (success) {
        toast.success(formatMessage({id: 'Campaign updated successfully'}))
        setUpdateToggle(false)
        if (checkedValue) {
          getCampaignsList('ACTIVE')
        } else {
          getCampaignsList()
        }
      } else {
        setShowBillingModal(true)
        setUpdateToggle(false)
        errors?.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      setShowBillingModal(true)
      setUpdateToggle(false)
      console.log(err)
    }
  }

  const updateInactiveToActive = async (campaignId: number) => {
    try {
      setUpdateToggle(true)
      const {
        data: {success, errors, data},
      } = await updateStatusInactiveToActive(campaignId)
      if (success) {
        toast.success(formatMessage({id: 'Campaign updated successfully'}))
        setUpdateToggle(false)

        if (checkedValue) {
          getCampaignsList('ACTIVE')
        } else {
          getCampaignsList()
        }
      } else {
        setShowBillingModal(true)
        setUpdateToggle(false)
        errors?.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      setShowBillingModal(true)
      setUpdateToggle(false)
      console.log(err)
    }
  }

  const toggle = () => {
    if (updateToggle) {
      return null
    } else {
      if (status === campaignStatus.INACTIVE) {
        setCampaignStatusString(campaignStatus.ACTIVE)
        updateInactiveToActive(campaignId)
      } else if (status === campaignStatus.ACTIVE) {
        setCampaignStatusString(campaignStatus.INACTIVE)
        updateActiveToInactive(campaignId)
      }
    }
  }

  return (
    <>
      <tbody key={key}>
        <tr className='campaign-row bg-white position-relative'>
          <td className='p-8'>
            <div
              className='d-flex justify-content-md-start cursor-pointer'
              onClick={() => navigate(`${campaignId}`)}
            >
              <div className='mt-md-1'>
                <img
                  className='me-3'
                  src={toAbsoluteUrl('/media/campaign/campaign_icon.svg')}
                  height='64px'
                  width='64px'
                />
              </div>
              <div className='text-black font-size-16 font-weight-600 d-flex flex-column justify-content-center'>
                {' '}
                <div>{name}</div>
                {user && (
                  <div
                    className='
                    h-6px
                    complete rounded-pill px-4 pb-6 pt-2'
                  >
                    <p className='font-size-10 font-weight-500 m-0'>{user?.email}</p>
                  </div>
                )}
              </div>
            </div>
          </td>
          <td className='pt-md-13'>
            <div className='d-flex justify-content-md-start mb-0'>
              <img className='mt-n4 me-2' src={toAbsoluteUrl('/media/campaign/filter.svg')} />
              <p className='fw-bold table-body-dynamic-text text-black font-size-14 font-weight-600'>
                {leadlistCount}{' '}
                <span className='ms-2'>
                  {' '}
                  <ToolTipUI
                    tooltipText={formatMessage({
                      id: 'GLOBAL.TOOLTIP.CAMPAIGN.LEAD_LIST',
                    })}
                  />
                </span>
              </p>
            </div>
            <p className='mt-n2 table-body-fix-text'>{formatMessage({id: 'Lists of leads'})}</p>
          </td>
          <td className='pt-md-13'>
            <div className='d-flex justify-content-md-start'>
              <img
                className='me-2'
                src={toAbsoluteUrl('/media/campaign/lead.svg')}
                height='20px '
                width='20px'
              />
              <p className='fw-bold table-body-dynamic-text text-black text-black font-size-14 font-weight-600'>
                {totalLeadsCount}
                <span className='ps-2'>
                  {' '}
                  <ToolTipUI
                    tooltipText={formatMessage({
                      id: 'GLOBAL.TOOLTIP.CAMPAIGN.ALL_LEADS',
                    })}
                  />
                </span>
              </p>
            </div>
            <p className='mt-n2 table-body-fix-text'>{formatMessage({id: 'All leads'})}</p>
          </td>
          <td className='pt-md-13'>
            <div className='d-flex justify-content-md-start'>
              <img
                className='me-2'
                src={toAbsoluteUrl('/media/campaign/acceptance_rate.svg')}
                height='20px '
                width='20px'
              />
              <p className='fw-bold table-body-dynamic-text text-black text-black font-size-14 font-weight-600'>
                {acceptanceRate}%{' '}
                <span className='ps-2'>
                  {' '}
                  <ToolTipUI
                    tooltipText={formatMessage({
                      id: 'GLOBAL.TOOLTIP.CAMPAIGN.ACCEPTANCE_RATE',
                    })}
                  />
                </span>
              </p>
            </div>
            <p className='mt-n2 table-body-fix-text'>{formatMessage({id: 'Acceptance rate'})}</p>
          </td>
          <td className='pt-md-13'>
            <div className='d-flex justify-content-md-start'>
              <img
                className='me-2'
                src={toAbsoluteUrl('/media/campaign/reply_rate.svg')}
                height='20px '
                width='20px'
              />
              <p className='fw-bold table-body-dynamic-text text-black text-black font-size-14 font-weight-600'>
                {replyRate}%
                <span className='ps-2'>
                  {' '}
                  <ToolTipUI
                    tooltipText={formatMessage({
                      id: 'GLOBAL.TOOLTIP.CAMPAIGN.REPLY_RATE',
                    })}
                  />
                </span>
              </p>
            </div>
            <p className='mt-n2 table-body-fix-text'>{formatMessage({id: 'Reply rate'})}</p>
          </td>
          <td className='pt-md-13 p-0'>
            <div className='d-flex justify-content-md-start'>
              <img
                className='me-2'
                src={toAbsoluteUrl('/media/campaign/calendar.svg')}
                height='20px '
                width='20px'
              />
              <p className='fw-bold table-body-dynamic-text text-black text-black font-size-14 font-weight-600'>
                {getDateValue(createdAtDate?.toString())
                  ? getDateValue(createdAtDate?.toString())
                  : DateTime.fromISO(createdAtDate).toFormat('dd MMM, yyyy')}{' '}
              </p>
            </div>
            <p className='mt-n2 table-body-fix-text'>
              {formatMessage({id: 'Created At'})}
              <span>
                {' '}
                <ToolTipUI
                  tooltipText={
                    (getDateValue(createdAtDate?.toString())
                      ? getDateValue(createdAtDate?.toString())
                      : DateTime.fromISO(createdAtDate).toFormat('dd MMM, yyyy')) +
                    ' ' +
                    (getTimeValue(createdAtDate?.toString())
                      ? getTimeValue(createdAtDate?.toString())
                      : DateTime.fromISO(createdAtDate).toFormat('H:m:s'))
                  }
                />
              </span>
            </p>
          </td>
          <td className='pt-md-13'>
            <div className='d-flex flex-column'>
              <div
                className={`toggle-button ${
                  campaignStatusString === campaignStatus.ACTIVE
                    ? 'active cursor-pointer'
                    : 'not-active cursor-pointer'
                } 
                ${campaignStatusString === campaignStatus.DRAFT ? 'show-tooltip' : 'cursor-pointer'}
                mt-n2 position-relative`}
                onClick={() => toggle()}
                onMouseEnter={() => {
                  if (campaignStatusString === campaignStatus.DRAFT) setShowTooltip(true)
                }}
                onMouseLeave={() => {
                  if (campaignStatusString === campaignStatus.DRAFT) setShowTooltip(false)
                }}
              >
                <div className='slider'></div>
                {showTooltip && (
                  <div className='tooltip-toggle'>
                    {formatMessage({id: 'Complete Campaign to turn it to active'})}
                  </div>
                )}
              </div>
              <div className='mt-4'>
                <p className='me-5 mt-n2 table-body-fix-text active-text font-size-12 font-weight-400'>
                  {campaignStatusString === campaignStatus.ACTIVE
                    ? 'Active'
                    : campaignStatusString === campaignStatus.INACTIVE
                    ? 'Inactive'
                    : 'Draft'}
                </p>
              </div>
            </div>
          </td>
          <td className='pt-md-13 pe-8 cursor-pointer'>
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
          </td>
        </tr>
      </tbody>
    </>
  )
}
