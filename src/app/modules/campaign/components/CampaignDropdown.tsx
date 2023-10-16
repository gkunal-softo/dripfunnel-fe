import {FC, useState} from 'react'
import {useIntl} from 'react-intl'
import {toast} from 'react-toastify'
import {DeleteConfirmationModal} from '../../widgets/components/DeleteConfirmationModal'
import {deleteCampaign} from '../core/_requests'
import '../styles/_campaign.scss'
import {campaignStatus} from '../core/_constants'

export const CampaignDropdown = ({
  isOpenCampaignOptions,
  campaignId,
  status,
  getCampaignsList,
}: {
  isOpenCampaignOptions: boolean
  campaignId: number
  status: string
  getCampaignsList: () => void
}) => {
  const {formatMessage} = useIntl()

  // useStates
  const [openDeleteCampaignModal, setOpenDeleteCampaignModal] = useState<boolean>(false)
  const [deletingCampaign, setDeletingCampaign] = useState<boolean>(false)

  const handleDeleteCampaign = async () => {
    if (status === campaignStatus.ACTIVE) {
      toast.error(formatMessage({id: 'Active campaign cannot be deleted'}))
      setOpenDeleteCampaignModal(false)
      return
    }
    try {
      setDeletingCampaign(true)
      const {
        data: {success, errors},
      } = await deleteCampaign(campaignId)
      if (success) {
        setDeletingCampaign(false)
        setOpenDeleteCampaignModal(false)
        getCampaignsList()
        toast.success(formatMessage({id: 'Campaign Deleted successfully'}))
      } else {
        setDeletingCampaign(false)
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      setDeletingCampaign(false)
      console.log(err)
    }
  }
  return (
    <>
      {isOpenCampaignOptions ? (
        <div className='menu menu-sub menu-sub-dropdown data-room-option-dropdown show campaign-dropdown'>
          <div className='option-padding' onClick={() => setOpenDeleteCampaignModal(true)}>
            <p className='mb-0 text-dark'>{formatMessage({id: 'Delete'})}</p>
          </div>

          <div className='separator border-gray-200'></div>
        </div>
      ) : null}
      <DeleteConfirmationModal
        showDeleteModal={openDeleteCampaignModal}
        setDeleteShowModal={setOpenDeleteCampaignModal}
        headingMessage={formatMessage({id: 'Delete Campaign'})}
        description={formatMessage({
          id: 'Are you sure you want to delete this campaign?',
        })}
        handleDelete={handleDeleteCampaign}
        deleteLoading={deletingCampaign}
      />
    </>
  )
}
