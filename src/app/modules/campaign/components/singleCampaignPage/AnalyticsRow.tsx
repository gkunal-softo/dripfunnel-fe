import React, {useEffect, useState} from 'react'
import {useIntl} from 'react-intl'
import {toAbsoluteUrl} from '../../../../../_metronic/helpers'
import '../../styles/_campaign.scss'
import {CampaignObject, campaignObject} from '../../core/_models'
import {DeleteConfirmationModal} from '../../../widgets/components/DeleteConfirmationModal'
import {campaignStatus} from '../../core/_constants'
import {toast} from 'react-toastify'
import {
  deleteCampaign,
  updateStatusActiveToInactive,
  updateStatusInactiveToActive,
} from '../../core/_requests'
import {useNavigate} from 'react-router-dom'
import {PageHeading} from '../../../template/components/PageHeading'
import {campaignDetailsBreadCrumbs, profileBreadCrumbs} from '../../../profile/core/_constants'
import {ToolTipUI} from '../../../widgets/components/UI/ToolTipUI'
import {useDateFormat} from '../../../../hooks/useDateFormat'
import {DateTime} from 'luxon'
import {useTimeFormat} from '../../../../hooks/useTimeFormat'

export const AnalyticsRow = ({
  key,
  data,
  progressPercent,
  listOfLeads,
  allLeads,
  acceptanceRate,
  replyRate,
  createdAtDate,
  getCampaignData,
}: {
  key: string
  data: CampaignObject | undefined
  progressPercent: string
  listOfLeads: string
  allLeads: string
  acceptanceRate: string
  replyRate: string
  createdAtDate: string
  getCampaignData: () => void
}) => {
  const {formatMessage} = useIntl()
  const navigate = useNavigate()
  const {getTimeValue} = useTimeFormat()
  // useStates
  const [openDeleteModal, setOpenDeleteModal] = useState<boolean>(false)
  const [deletingCampaignInside, setDeletingCampaignInside] = useState<boolean>(false)
  const {getDateValue} = useDateFormat()
  const [updateToggle, setUpdateToggle] = useState<boolean>(false)
  const [campaignStatusStr, setCampaignStatusStr] = useState<string | undefined>(data?.status)

  useEffect(() => {
    setCampaignStatusStr(data?.status)
  }, [data?.status])

  const updateActiveToInactive = async (campaignId: number) => {
    try {
      setUpdateToggle(true)
      const {
        data: {success, errors, data},
      } = await updateStatusActiveToInactive(campaignId)
      if (success) {
        toast.success(formatMessage({id: 'Campaign updated successfully'}))
        getCampaignData()
        setUpdateToggle(false)
      } else {
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
        setUpdateToggle(false)
      }
    } catch (err) {
      console.log(err)
      setUpdateToggle(false)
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
        getCampaignData()
        setUpdateToggle(false)
      } else {
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
        setUpdateToggle(false)
      }
    } catch (err) {
      console.log(err)
      setUpdateToggle(false)
    }
  }
  const toggle = () => {
    if (updateToggle) {
      return null
    } else {
      if (data?.status === campaignStatus.INACTIVE) {
        setCampaignStatusStr(campaignStatus.ACTIVE)
        updateInactiveToActive(data?.campaignId)
      } else if (data?.status === campaignStatus.ACTIVE) {
        setCampaignStatusStr(campaignStatus.INACTIVE)
        updateActiveToInactive(data!.campaignId)
      }
    }
  }

  const handleDeleteCampaignInside = async () => {
    if (data?.status === campaignStatus.ACTIVE) {
      toast.error(formatMessage({id: 'Active campaign cannot be deleted'}))
      setOpenDeleteModal(false)
      return
    }
    try {
      setDeletingCampaignInside(true)
      if (data) {
        const {
          data: {success, errors},
        } = await deleteCampaign(data?.campaignId)
        if (success) {
          setDeletingCampaignInside(false)
          setOpenDeleteModal(false)
          navigate(`/`)
          toast.success(formatMessage({id: 'Campaign Deleted successfully'}))
        } else {
          setDeletingCampaignInside(false)
          errors.forEach((error: string) => {
            toast.error(formatMessage({id: error}))
          })
        }
      }
    } catch (err) {
      setDeletingCampaignInside(false)
      console.log(err)
    }
  }

  return (
    <>
      <div className='bg-white'>
        <div className='px-8 pt-8'>
          <PageHeading
            title={formatMessage({id: 'Campaign'})}
            description={formatMessage({
              id: 'A campaign in DripFunnel is like a scheduled task where you use automation to reach out to a specific group of people with pre-set actions at certain times.',
            })}
            tooltipText={formatMessage({id: 'GLOBAL.TOOLTIP.CAMPAIGNS.TITLE'})}
            breadcrumbs={campaignDetailsBreadCrumbs}
            breadcrumbTitle={data?.name}
          ></PageHeading>
        </div>
        <div className='separator my-4'></div>
        <div className='title d-md-flex justify-content-md-between'>
          <div className='table-responsive m-0 p-0 w-100 mt-4' key={key}>
            <table className='table table-hover campaigns-table'>
              <tbody key={key}>
                <tr className='campaign-row bg-white position-relative'>
                  <td className=''>
                    <div className='d-flex justify-content-md-start'>
                      <div className='mt-md-1'>
                        <img
                          className='me-3'
                          src={toAbsoluteUrl('/media/campaign/campaign_icon.svg')}
                          height='64px'
                          width='64px'
                        />
                      </div>
                      <div className='text-black font-size-14 font-weight-600 d-flex flex-column justify-content-center'>
                        {' '}
                        <div>{data?.name}</div>
                        {data?.user?.linkedin_name && (
                          <div
                            className='
                    h-6px
                   pb-6 pt-2 d-flex'
                          >
                            <img
                              className='me-2'
                              src={toAbsoluteUrl('/media/icons/investor/linkedin.svg')}
                              height='16px'
                              width='16px'
                            />
                            <p className='font-size-14 font-weight-600 m-0 linkedin-text'>
                              {data?.user?.linkedin_name}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className=''>
                    <div className='d-flex justify-content-md-start mb-0'>
                      <img
                        className='mt-n4 me-2'
                        src={toAbsoluteUrl('/media/campaign/filter.svg')}
                      />
                      <p className='fw-bold table-body-dynamic-text text-black font-size-14 font-weight-600'>
                        {data?.leadLists.length}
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

                    <p className='mt-n2 table-body-fix-text'>
                      {formatMessage({id: 'Lists of leads'})}
                    </p>
                  </td>
                  <td className=''>
                    <div className='d-flex justify-content-md-start'>
                      <img
                        className='me-2'
                        src={toAbsoluteUrl('/media/campaign/lead.svg')}
                        height='20px '
                        width='20px'
                      />
                      <p className='fw-bold table-body-dynamic-text text-black text-black font-size-14 font-weight-60'>
                        {data?.totalLeadsCount}
                        <span className='ms-2'>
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
                  <td className=''>
                    <div className='d-flex justify-content-md-start'>
                      <img
                        className='me-2'
                        src={toAbsoluteUrl('/media/campaign/acceptance_rate.svg')}
                        height='20px '
                        width='20px'
                      />
                      <p className='fw-bold table-body-dynamic-text text-black text-black font-size-14 font-weight-60'>
                        {acceptanceRate}%
                        <span className='ms-2'>
                          {' '}
                          <ToolTipUI
                            tooltipText={formatMessage({
                              id: 'GLOBAL.TOOLTIP.CAMPAIGN.ACCEPTANCE_RATE',
                            })}
                          />
                        </span>
                      </p>
                    </div>
                    <p className='mt-n2 table-body-fix-text'>
                      {formatMessage({id: 'Acceptance rate'})}
                    </p>
                  </td>
                  <td className=''>
                    <div className='d-flex justify-content-md-start'>
                      <img
                        className='me-2'
                        src={toAbsoluteUrl('/media/campaign/reply_rate.svg')}
                        height='20px '
                        width='20px'
                      />
                      <p className='fw-bold table-body-dynamic-text text-black font-size-14 font-weight-600'>
                        {replyRate}%
                        <span className='ms-2'>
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
                  <td className='pe-0 ps-0'>
                    <div className='d-flex justify-content-md-start'>
                      <img
                        className='me-2'
                        src={toAbsoluteUrl('/media/campaign/calendar.svg')}
                        height='20px '
                        width='20px'
                      />
                      <p className='fw-bold table-body-dynamic-text text-black text-black font-size-14 font-weight-60'>
                        {getDateValue(data?.createdAt?.toString())
                          ? getDateValue(data?.createdAt?.toString())
                          : data?.createdAt &&
                            DateTime.fromISO(data?.createdAt).toFormat('dd MMM, yyyy')}{' '}
                        <span className=''>
                          {' '}
                          <ToolTipUI
                            tooltipText={
                              (getDateValue(data?.createdAt?.toString())
                                ? getDateValue(data?.createdAt?.toString())
                                : data?.createdAt &&
                                  DateTime.fromISO(data?.createdAt).toFormat('dd MMM, yyyy')) +
                              ' ' +
                              (getTimeValue(data?.createdAt?.toString())
                                ? getTimeValue(data?.createdAt?.toString())
                                : data?.createdAt &&
                                  DateTime.fromISO(data?.createdAt).toFormat('H:m:s'))
                            }
                          />
                        </span>
                      </p>
                    </div>
                    <p className='mt-n2 table-body-fix-text'>{formatMessage({id: 'Created At'})}</p>
                  </td>
                  <td className='pt-3'>
                    <div className='d-flex flex-column'>
                      <div
                        className={`toggle-button ${
                          campaignStatusStr === campaignStatus.ACTIVE
                            ? 'active cursor-pointer'
                            : 'not-active cursor-pointer'
                        } mt-n2`}
                        onClick={toggle}
                      >
                        <div className='slider'></div>
                      </div>
                      <div className='mt-4'>
                        <p className='me-5 mt-n2 table-body-fix-text active-text'>
                          {campaignStatusStr === campaignStatus.ACTIVE
                            ? 'Active'
                            : campaignStatusStr === campaignStatus.INACTIVE
                            ? 'Inactive'
                            : 'Draft'}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className='pe-8 pt-2'>
                    <div
                      className='d-flex justify-content-md-start'
                      onClick={() => {
                        setOpenDeleteModal(!openDeleteModal)
                      }}
                    >
                      <img
                        className='cursor-pointer'
                        src={toAbsoluteUrl('/media/campaign/trash.svg')}
                        height='32px '
                        width='32px'
                      />
                      <DeleteConfirmationModal
                        showDeleteModal={openDeleteModal}
                        setDeleteShowModal={setOpenDeleteModal}
                        headingMessage={formatMessage({id: 'Delete Campaign'})}
                        description={formatMessage({
                          id: 'Are you sure you want to delete this campaign?',
                        })}
                        handleDelete={handleDeleteCampaignInside}
                        deleteLoading={deletingCampaignInside}
                      />
                    </div>
                    <p className='table-body-fix-text'>{formatMessage({id: 'Remove'})}</p>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}
