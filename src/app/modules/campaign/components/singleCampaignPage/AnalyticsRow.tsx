import React, {useState} from 'react'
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
import {profileBreadCrumbs} from '../../../profile/core/_constants'
import {ToolTipUI} from '../../../widgets/components/UI/ToolTipUI'
import {useDateFormat} from '../../../../hooks/useDateFormat'
import {DateTime} from 'luxon'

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
  // useStates
  const [openDeleteModal, setOpenDeleteModal] = useState<boolean>(false)
  const [deletingCampaignInside, setDeletingCampaignInside] = useState<boolean>(false)
  const {getDateValue} = useDateFormat()

  const updateActiveToInactive = async (campaignId: number) => {
    try {
      const {
        data: {success, errors, data},
      } = await updateStatusActiveToInactive(campaignId)
      if (success) {
        toast.success(formatMessage({id: 'Campaign updated successfully'}))
        getCampaignData()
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
        getCampaignData()
      } else {
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      console.log(err)
    }
  }
  const toggle = () => {
    if (data?.status === campaignStatus.INACTIVE) {
      updateInactiveToActive(data?.campaignId)
    } else if (data?.status === campaignStatus.ACTIVE) {
      updateActiveToInactive(data!.campaignId)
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
      <div className='bg-white mt-5'>
        <div className='px-8'>
          <PageHeading
            title={formatMessage({id: 'Campaign'})}
            description={formatMessage({
              id: 'A campaign is a series of steps related to processing data. It is similar to the closely related concept of a business process.',
            })}
            tooltipText={formatMessage({id: 'GLOBAL.TOOLTIP.WORKFLOW.TITLE'})}
            breadcrumbs={profileBreadCrumbs}
            breadcrumbTitle={formatMessage({id: 'Campaign'})}
          ></PageHeading>
        </div>

        <div className='title d-md-flex justify-content-md-between pb-4'>
          <div className='table-responsive m-0 p-0 w-100 mt-4' key={key}>
            {/* <table className='table table-hover campaigns-table'>
          <tbody>
            <tr className='bg-white'>
              <td>
                <div className='d-flex justify-content-md-start'>
                  <img
                    className='me-3'
                    src={toAbsoluteUrl('/media/icons/investor/dummy_profile_user.svg')}
                    height='55px'
                    width='55px'
                  />
                  <div>
                    {' '}
                    <p className='table-body-dynamic-text'>{data?.name}</p>
                    <div className='col-md-10 h-6px progress  w-85'>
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
                  <p className='fw-bold table-body-dynamic-text'>{listOfLeads}</p>
                </div>
                <p className='mt-n2 table-body-fix-text'>{formatMessage({id: 'Lists of leads'})}</p>
              </td>
              <td>
                <p className='fw-bold'>{acceptanceRate}%</p>
                <p className='mt-n2 table-body-fix-text'>
                  {formatMessage({id: 'Acceptance rate'})}
                </p>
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
                  <p className='me-5 mt-n3 fw-bold active-text'>
                    {data?.status === campaignStatus.ACTIVE
                      ? 'Active'
                      : data?.status === campaignStatus.INACTIVE
                      ? 'Inactive'
                      : 'Draft'}
                  </p>
                  <div
                    className='cursor-pointer'
                    onClick={() => {
                      setOpenDeleteModal(!openDeleteModal)
                    }}
                  >
                    <img
                      src={toAbsoluteUrl('/media/icons/investor-updates/deleteRed.svg')}
                      height='20px'
                      width='20px'
                      className='mt-4'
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
                </div>
                <div
                  className={`toggle-button ${
                    data?.status === campaignStatus.ACTIVE ? 'active' : 'not-active'
                  } mt-n3`}
                  onClick={toggle}
                >
                  <div className='slider'></div>
                </div>
              </td>
            </tr>
          </tbody>
        </table> */}

            <tbody key={key}>
              <tr className='campaign-row bg-white position-relative'>
                <td className=''>
                  <div className='d-flex justify-content-md-start cursor-pointer'>
                    <div className='mt-md-1'>
                      <img
                        className='me-3'
                        src={toAbsoluteUrl('/media/campaign/campaign_icon.svg')}
                        height='64px'
                        width='64px'
                      />
                    </div>
                    <div>
                      {' '}
                      <p className='table-body-dynamic-text text-black font-size-14 font-weight-600'>
                        {data?.name}
                      </p>
                      <div className='col-md-10 h-6px progress w-150px'>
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
                <td className=''>
                  <div className='d-flex justify-content-md-start mb-0'>
                    <img className='mt-n4 me-2' src={toAbsoluteUrl('/media/campaign/filter.svg')} />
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
                <td className='p-0'>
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
                          tooltipText={formatMessage({
                            id: 'GLOBAL.TOOLTIP.CAMPAIGN.CREATED_DATE',
                          })}
                        />
                      </span>
                    </p>
                  </div>
                  <p className='mt-n2 table-body-fix-text'>{formatMessage({id: 'Created'})}</p>
                </td>
                <td className=''>
                  <div className='d-flex flex-column'>
                    <div
                      className={`toggle-button ${
                        data?.status === campaignStatus.ACTIVE ? 'active' : 'not-active'
                      } mt-n2`}
                      onClick={toggle}
                    >
                      <div className='slider'></div>
                    </div>
                    <div className='mt-4'>
                      <p className='me-5 mt-n2 table-body-fix-text active-text font-size-12 font-weight-400'>
                        {data?.status === campaignStatus.ACTIVE
                          ? 'Active'
                          : data?.status === campaignStatus.INACTIVE
                          ? 'Inactive'
                          : 'Draft'}
                      </p>
                    </div>
                  </div>
                </td>
                <td className='pe-10'>
                  <div
                    className='d-flex justify-content-md-start'
                    onClick={() => {
                      setOpenDeleteModal(!openDeleteModal)
                    }}
                  >
                    <img
                      className=''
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
          </div>
        </div>
      </div>
    </>
  )
}
