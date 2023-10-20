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
  const [updateToggle, setUpdateToggle] = useState<boolean>(false)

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
        updateInactiveToActive(data?.campaignId)
      } else if (data?.status === campaignStatus.ACTIVE) {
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
      <div className=' table-responsive' key={key}>
        <table className='table table-hover campaigns-table'>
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
        </table>
      </div>
    </>
  )
}
