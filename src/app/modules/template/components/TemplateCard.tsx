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
import {user} from '../core/models/_workflowCard'
import OverlayTrigger from 'react-bootstrap/OverlayTrigger'
import Tooltip from 'react-bootstrap/Tooltip'
import {useTimeFormat} from '../../../hooks/useTimeFormat'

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
  workflowUpdatedBy,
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
  workflowUpdatedBy?: user | undefined
}) {
  const navigate = useNavigate()
  const {formatMessage} = useIntl()
  const {getDateValue} = useDateFormat()
  const fullName = userfirstName + ' ' + userLastName
  const {getTimeValue} = useTimeFormat()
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

  const timeDifference = () => {
    const creationDateTime = DateTime.fromISO(creationDate).toFormat('dd MMM, yyyy')
    const updatedDateTime = DateTime.fromISO(lastEditedDate).toFormat('dd MMM, yyyy')
    const creationMinute = DateTime.fromISO(creationDate).toFormat('H:m:s')
    const updationMinute = DateTime.fromISO(lastEditedDate).toFormat('H:m:s')

    const diffInMinutes = DateTime.fromFormat(updationMinute, 'H:m:s').diff(
      DateTime.fromFormat(creationMinute, 'H:m:s'),
      'minutes'
    ).minutes
    return (
      creationDateTime !== updatedDateTime ||
      (creationDateTime === updatedDateTime && diffInMinutes > 2)
    )
  }

  return (
    <>
      <div className='col px-2 template-col'>
        <div className='Template-Card-Wrapper'>
          <div className='card'>
            <div className='image-border p-5'>
              <div
                className={`d-flex ${
                  timeDifference() ? 'justify-content-between' : 'justify-content-end'
                }`}
              >
                {userId && teamId && timeDifference() && (
                  <div className='font-size-12 view-text d-flex'>
                    <span>{formatMessage({id: 'Last edited: '})}</span>
                    <div className='d-flex'>
                      <div>
                        {' ' + workflowUpdatedBy?.firstName + ' ' + workflowUpdatedBy?.lastName}{' '}
                      </div>
                      <OverlayTrigger
                        placement='top'
                        overlay={
                          <Tooltip>
                            <span className='text-nowrap view-text'>
                              {(getDateValue(lastEditedDate?.toString())
                                ? getDateValue(lastEditedDate?.toString())
                                : DateTime.fromISO(lastEditedDate).toFormat('dd MMM, yyyy')) +
                                ' ' +
                                (getTimeValue(lastEditedDate?.toString())
                                  ? getTimeValue(lastEditedDate?.toString())
                                  : DateTime.fromISO(lastEditedDate).toFormat('H:m:s'))}
                            </span>
                          </Tooltip>
                        }
                      >
                        <img
                          className='cursor-pointer'
                          src={toAbsoluteUrl('/media/illustrations/misc/clock.svg')}
                          alt='clock'
                          height='18px'
                          width='18px'
                        />
                      </OverlayTrigger>
                    </div>
                  </div>
                )}
                <div onClick={() => setOpenDeleteModal(true)}>
                  {userId && teamId && (
                    <img
                      className='delete-icon cursor-pointer'
                      src={toAbsoluteUrl('/media/icons/investor-updates/deleteIcon.svg')}
                      alt='delete'
                      height='18px'
                      width='18px'
                    />
                  )}
                </div>
              </div>
              <div className='d-flex justify-content-center align-items-center'>
                <img src={thumbnailImg} className={`img-fluid`} alt='Card' />
              </div>
            </div>
            <div className='p-5'>
              <div className='pb-5 d-flex flex-column'>
                <h5 className='card-title m-0 font-size-16 pb-3 font-weight-600'>{btnText}</h5>
                <div className='font-size-12 text-black font-weight-400'>
                  {userId && teamId ? (
                    <>
                      <div className='d-flex flex-wrap'>
                        <div>{formatMessage({id: 'Created by: '})}</div>
                        <div>
                          {fullName}
                          <OverlayTrigger
                            placement='top'
                            overlay={
                              <Tooltip>
                                <span className='text-nowrap view-text'>
                                  {(getDateValue(creationDate?.toString())
                                    ? getDateValue(creationDate?.toString())
                                    : DateTime.fromISO(creationDate).toFormat('dd MMM, yyyy')) +
                                    ' ' +
                                    (getTimeValue(creationDate?.toString())
                                      ? getTimeValue(creationDate?.toString())
                                      : DateTime.fromISO(creationDate).toFormat('H:m:s'))}
                                </span>
                              </Tooltip>
                            }
                          >
                            <img
                              className=' cursor-pointer'
                              src={toAbsoluteUrl('/media/illustrations/misc/clock.svg')}
                              alt='clock'
                              height='18px'
                              width='18px'
                            />
                          </OverlayTrigger>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      {formatMessage({id: 'Saved on: '})}{' '}
                      <span>
                        {getDateValue(creationDate?.toString())
                          ? getDateValue(creationDate?.toString())
                          : DateTime.fromISO(creationDate).toFormat('dd MMM, yyyy')}
                      </span>
                    </>
                  )}
                </div>
              </div>
              <div className={`workflow-edit-mobile ${status ? 'workflow-status' : ''}`}>
                {status && (
                  <div
                    className={`${
                      status === 'COMPLETE' ? 'complete' : 'incomplete'
                    } d-flex align-self-center rounded-pill px-4 py-2 mb-3`}
                  >
                    <div className='font-size-10 font-weight-500 m-0'>{formattedStatus}</div>
                  </div>
                )}
                <div>
                  <button className='btn p-3 px-4 text-center view-btn'>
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
                      <div className='orange-color'>
                        {userId && teamId
                          ? formatMessage({id: 'Edit'})
                          : formatMessage({id: 'View'})}
                      </div>
                    </div>
                  </button>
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
      </div>
    </>
  )
}
