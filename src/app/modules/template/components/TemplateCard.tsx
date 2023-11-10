import React, {useState, useEffect} from 'react'
import '../styles/_template.scss'
import {toAbsoluteUrl} from '../../../../_metronic/helpers'
import {useNavigate} from 'react-router-dom'
import {useIntl} from 'react-intl'
import {useDateFormat} from '../../../hooks/useDateFormat'
import {DateTime} from 'luxon'
import {deleteWorkflow} from '../core/_requests'
import {DeleteConfirmationModal} from '../../widgets/components/DeleteConfirmationModal'
import {toast} from 'react-toastify'
import {templateType} from '../../campaign/core/_constants'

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
  getAllWorkflowsData: (value: string) => void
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
        getAllWorkflowsData(templateType.USER)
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
  const [formattedStatus, setFormattedStatus] = useState('')
  useEffect(() => {
    if (status) {
      const formattedStatus = status.charAt(0).toUpperCase() + status.slice(1).toLowerCase()
      setFormattedStatus(formattedStatus)
    }
  }, [status])
  return (
    <>
      {/* <div className='col px-3 template-col'>
        <div className='Template-Card-Wrapper'>
          <div className='card'>
          <div>
          {userId && teamId && (
              <p className='edit-icon font-size-12'>
                {formatMessage({id: 'Last edited :'})}&nbsp;
                <span>
                  {getDateValue(lastEditedDate?.toString())
                    ? getDateValue(lastEditedDate?.toString())
                    : DateTime.fromISO(lastEditedDate).toFormat('dd MMM, yyyy')}
                </span>
              </p>
            )}
            <div onClick={() => setOpenDeleteModal(true)}>
              {userId && teamId && (
                <img
                  className='delete-icon cursor-pointer'
                  src={toAbsoluteUrl('/media/icons/investor-updates/deleteIcon.svg')}
                  alt='delete'
                  height='24px'
                  width='24px'
                />
              )}
            </div>
            <div className='d-flex justify-content-center align-items-center p-6 image-border'>
              <img
                src={thumbnailImg}
                className={`img-fluid ${userId && teamId ? 'pt-6' : ''}`}
                alt='Card'
              />
            </div>
            <div className='template-card-body'>
              <div className='pb-5 d-flex flex-column'>
                <h5 className='card-title px-2 m-0 font-size-16'>{btnText}</h5>
                <div className='font-size-12 px-2'>
                  {formatMessage({id: 'Save on :'})}
                  <span className='ms-1'>
                    {getDateValue(creationDate?.toString())
                      ? getDateValue(creationDate?.toString())
                      : DateTime.fromISO(creationDate).toFormat('dd MMM, yyyy')}
                  </span>
                </div>
              </div>
              <div
                className={`d-flex ${status ? 'justify-content-between' : 'justify-content-end'}`}
              >
                {status && (
                  <div
                    className={`${
                      status === 'COMPLETE' ? 'complete' : 'incomplete'
                    } d-flex align-self-center rounded-pill p-2`}
                  >
                    {formattedStatus}
                  </div>
                )}
                <button className='btn p-3 px-4 text-center ms-2 view-btn'>
                  <div
                    className='d-flex justify-space-between cursor-pointer'
                    onClick={() => navigate(`${workflowId}`)}
                  >
                    {userId && teamId ? (
                      <img
                        src={toAbsoluteUrl('/media/icons/duotune/general/edit.svg')}
                        alt='delete'
                        height='16px'
                        width='16px'
                        className='me-2'
                      />
                    ) : (
                      <img
                        className='me-3'
                        width='18px'
                        height='18px'
                        src={toAbsoluteUrl('/media/icons/duotune/general/view.svg')}
                      />
                    )}
                    <span className='view-text'>
                      {userId && teamId ? formatMessage({id: 'Edit'}) : formatMessage({id: 'View'})}
                    </span>
                  </div>
                </button>
              </div>
            </div>
          </div>
          </div>
        </div>
      </div> */}
      <div className='col px-3 template-col'>
        <div className='Template-Card-Wrapper'>
          <div className='card'>
            <div className='image-border p-5'>
              {userId && teamId && (
                <p className='font-size-12 view-text'>
                  {formatMessage({id: 'Last edited :'})}&nbsp;
                  <span>
                    {getDateValue(lastEditedDate?.toString())
                      ? getDateValue(lastEditedDate?.toString())
                      : DateTime.fromISO(lastEditedDate).toFormat('dd MMM, yyyy')}
                  </span>
                </p>
              )}
              <div onClick={() => setOpenDeleteModal(true)}>
                {userId && teamId && (
                  <img
                    className='delete-icon cursor-pointer'
                    src={toAbsoluteUrl('/media/icons/investor-updates/deleteIcon.svg')}
                    alt='delete'
                    height='24px'
                    width='24px'
                  />
                )}
              </div>
              <div className='d-flex justify-content-center align-items-center'>
                <img
                  src={thumbnailImg}
                  className={`img-fluid ${userId && teamId ? '' : ''}`}
                  alt='Card'
                />
              </div>
            </div>
            <div className='p-5'>
              <div className='pb-5 d-flex flex-column'>
                <h5 className='card-title m-0 font-size-16 pb-3 font-weight-600'>{btnText}</h5>
                <div className='font-size-12 text-black font-weight-400'>
                  {formatMessage({id: 'Save on :'})}
                  <span className='ms-1'>
                    {getDateValue(creationDate?.toString())
                      ? getDateValue(creationDate?.toString())
                      : DateTime.fromISO(creationDate).toFormat('dd MMM, yyyy')}
                  </span>
                </div>
              </div>
              <div
                className={`d-flex ${status ? 'justify-content-between' : 'justify-content-end'}`}
              >
                {status && (
                  <div
                    className={`${
                      status === 'COMPLETE' ? 'complete' : 'incomplete'
                    } d-flex align-self-center rounded-pill px-4 py-2 mb-3`}
                  >
                    <p className='font-size-10 font-weight-500 m-0'>{formattedStatus}</p>
                  </div>
                )}
                <div>
                  <button className='btn p-3 px-4 text-center ms-2 view-btn'>
                    <div
                      className='d-flex justify-space-between cursor-pointer'
                      onClick={() => navigate(`${workflowId}`)}
                    >
                      {userId && teamId ? (
                        <img
                          src={toAbsoluteUrl('/media/icons/duotune/general/edit.svg')}
                          alt='delete'
                          height='16px'
                          width='16px'
                          className='me-2'
                        />
                      ) : (
                        <img
                          className='me-3'
                          width='18px'
                          height='18px'
                          src={toAbsoluteUrl('/media/icons/duotune/general/view.svg')}
                        />
                      )}
                      <span className='view-text'>
                        {userId && teamId
                          ? formatMessage({id: 'Edit'})
                          : formatMessage({id: 'View'})}
                      </span>
                    </div>
                  </button>
                </div>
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
