import React, {useState} from 'react'
import '../styles/_template.scss'
import {toAbsoluteUrl} from '../../../../_metronic/helpers'
import {useNavigate} from 'react-router-dom'
import {useIntl} from 'react-intl'
import {useDateFormat} from '../../../hooks/useDateFormat'
import {DateTime} from 'luxon'
import {deleteWorkflow} from '../core/_requests'
import {DeleteConfirmationModal} from '../../widgets/components/DeleteConfirmationModal'
import {toast} from 'react-toastify'

export function TemplateCard({
  btnText,
  thumbnailImg,
  lastEditedDate,
  creationDate,
  workflowId,
  userfirstName,
  userLastName,
  userId,
  teamId,
  firstStepId,
  getAllWorkflowsData,
  status,
}: {
  btnText: string
  thumbnailImg: string
  lastEditedDate: string
  creationDate: string
  workflowId: number
  userfirstName: string
  userLastName: string
  userId: number
  teamId: number
  firstStepId: number
  getAllWorkflowsData: () => void
  status?: string
}) {
  const navigate = useNavigate()
  const {formatMessage} = useIntl()
  const {getDateValue} = useDateFormat()
  const fullName = userfirstName + ' ' + userLastName

  // useStates
  const [openDeleteModal, setOpenDeleteModal] = useState<boolean>(false)
  const [deleteLoading, setDeleteLoading] = useState<boolean>(false)

  const handleDeleteWorkflow = async (workflowId: number) => {
    try {
      setDeleteLoading(true)
      const {
        data: {success, errors},
      } = await deleteWorkflow(workflowId)
      if (success) {
        setDeleteLoading(false)
        setOpenDeleteModal(false)
        getAllWorkflowsData()
        toast.success(formatMessage({id: 'Workflow Deleted successfully'}))
      } else {
        setDeleteLoading(false)
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      setDeleteLoading(false)
      console.log(err)
    }
  }
  return (
    <>
      <div className='col-md-5 col-xl-3 '>
        <div className='Template-Card-Wrapper mt-5'>
          <div className='card'>
            <p className='edit-icon bg-white text-dark p-2 rounded'>
              {formatMessage({id: 'Last edited :'})}&nbsp;
              <span>
                {getDateValue(lastEditedDate?.toString())
                  ? getDateValue(lastEditedDate?.toString())
                  : DateTime.fromISO(lastEditedDate).toFormat('dd MMM, yyyy')}
              </span>
            </p>
            <p className='img-title text-light p-2 rounded' style={{backgroundColor: '#ff8f55'}}>
              {userId && fullName}
              {!userId && formatMessage({id: 'DripFunnel'})}
            </p>
            {status && (
              <p
                className={`${
                  status === 'COMPLETE' ? 'text-success' : 'text-danger'
                } status-title bg-white fw-semibold py-2 px-3 rounded-pill`}
              >
                {status}
              </p>
            )}
            <div onClick={() => setOpenDeleteModal(true)}>
              {userId && teamId && (
                <img
                  className='delete-icon cursor-pointer'
                  src={toAbsoluteUrl('/media/icons/investor-updates/deleteRed.svg')}
                  alt='delete'
                  height='20px'
                  width='20px'
                />
              )}
            </div>
            <img src={thumbnailImg} className='img-fluid' alt='Card' />
            <div className='template-card-body'>
              <div className='py-5 d-flex align-items-center justify-content-between '>
                <h5 className='card-title px-2'>{btnText}</h5>

                <button className='btn btn-outline p-3 text-center ms-2'>
                  <div
                    className='d-flex justify-space-between cursor-pointer'
                    onClick={() => navigate(`${workflowId}`)}
                  >
                    {userId && teamId ? (
                      <img
                        src={toAbsoluteUrl('/media/icons/duotune/general/pencil.svg')}
                        alt='delete'
                        height='20px'
                        width='20px'
                        className='me-2'
                      />
                    ) : (
                      <img
                        className='me-4'
                        width='18px'
                        height='18px'
                        src={toAbsoluteUrl('/media/icons/duotune/general/eye.png')}
                      />
                    )}
                    <span>
                      {userId && teamId
                        ? formatMessage({id: 'View/Edit'})
                        : formatMessage({id: 'Preview'})}
                    </span>
                  </div>
                </button>
              </div>
              <div className='d-flex justify-content-start fw-light'>
                {formatMessage({id: 'Saved on :'})}
                <span className='ms-1'>
                  {getDateValue(creationDate?.toString())
                    ? getDateValue(creationDate?.toString())
                    : DateTime.fromISO(creationDate).toFormat('dd MMM, yyyy')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <DeleteConfirmationModal
        showDeleteModal={openDeleteModal}
        setDeleteShowModal={setOpenDeleteModal}
        headingMessage={formatMessage({id: 'Delete Workflow'})}
        description={formatMessage({
          id: 'Are you sure you want to delete this workflow permanently?',
        })}
        handleDelete={handleDeleteWorkflow}
        deleteLoading={deleteLoading}
        id={workflowId}
      />
    </>
  )
}
