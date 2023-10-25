/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC, useState} from 'react'
import {useIntl} from 'react-intl'
import '../styles/_template.scss'
import {CustomiseInputBoxesModal} from './CustomiseInputBoxesModal'
import {toast} from 'react-toastify'
import {updateWorkflowStep, deleteWorkflowStep} from '../core/_requests'
import {DeleteConfirmationModal} from '../../widgets/components/DeleteConfirmationModal'
import {getSingleWorkflowStepValues} from '../core/_requests'
import {workflowStepData} from '../core/models/_workflowStep'

const TreeNodeDropdown = ({
  isOpenTreeNode,
  workflowStepId,
  getSingleWorkflowData,
  workflowId,
  hasMessage,
}: {
  isOpenTreeNode: boolean
  workflowStepId: number | null
  getSingleWorkflowData: (value: number) => void
  workflowId: number
  hasMessage: boolean
}) => {
  const {formatMessage} = useIntl()

  // useStates
  const [openInputBoxModal, setOpenInputBoxModal] = useState<boolean>(false)
  const [saveMessageLoading, setSaveMessageLoading] = useState<boolean>(false)
  const [primaryMsg, setPrimaryMsg] = useState<string>('')
  const [secondaryMsg, setSecondaryMsg] = useState<string>('')
  const [showDeleteStepModal, setShowDeleteStepModal] = useState<boolean>(false)
  const [deletingStep, setDeletingStep] = useState<boolean>(false)
  const [workflowStepData, setWorkflowStepData] = useState<workflowStepData[]>([])
  const [msgErr, setMsgErr] = useState<boolean>(false)
  const [altMsgErr, setAltMsgErr] = useState<boolean>(false)

  const getSingleWorkflowStepData = async (workflowStepId: number | null) => {
    try {
      const {
        data: {data, success, errors},
      } = await getSingleWorkflowStepValues(workflowStepId)

      if (success) {
        setWorkflowStepData(data)
        setPrimaryMsg(data?.primaryValue)
        setSecondaryMsg(data?.secondaryValue)
      } else {
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      console.log(err)
    }
  }

  const handleUpdateWorkflowStepValue = async () => {
    if (!primaryMsg) {
      setMsgErr(true)
      return
    } else if (!secondaryMsg) {
      setAltMsgErr(true)
      return
    }
    try {
      setSaveMessageLoading(true)
      const {
        data: {success, errors},
      } = await updateWorkflowStep(primaryMsg, secondaryMsg, workflowStepId)
      if (success) {
        setOpenInputBoxModal(false)
        setPrimaryMsg('')
        setPrimaryMsg('')
        toast.success(formatMessage({id: 'Message saved successfully'}))
        setSaveMessageLoading(false)
      } else {
        setOpenInputBoxModal(false)
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
        setSaveMessageLoading(false)
      }
    } catch (err) {
      setSaveMessageLoading(false)
      console.log(err)
    }
  }

  const handleDeleteWorkflowStep = async () => {
    try {
      setDeletingStep(true)
      const {
        data: {success, errors},
      } = await deleteWorkflowStep(workflowStepId)
      if (success) {
        setDeletingStep(false)
        setShowDeleteStepModal(false)
        getSingleWorkflowData(workflowId)
        toast.success(formatMessage({id: 'Workflow Step Deleted successfully'}))
      } else {
        setDeletingStep(false)
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      setDeletingStep(false)
      console.log(err)
    }
  }

  return (
    <>
      {isOpenTreeNode ? (
        <div className='menu menu-sub menu-sub-dropdown data-room-option-dropdown show tree-node-dropdown'>
          {hasMessage ? (
            <>
              <div
                className='option-padding'
                onClick={() => {
                  setOpenInputBoxModal(true)
                  getSingleWorkflowStepData(workflowStepId)
                }}
              >
                <p className='mb-0 text-dark'>{formatMessage({id: 'Customise'})}</p>
              </div>

              <div className='separator border-gray-200'></div>
            </>
          ) : null}
          <div className='option-padding' onClick={() => setShowDeleteStepModal(true)}>
            <p className='mb-0 text-dark'>{formatMessage({id: 'Remove'})}</p>
          </div>
        </div>
      ) : null}
      <CustomiseInputBoxesModal
        openInputBoxModal={openInputBoxModal}
        setOpenInputBoxModal={setOpenInputBoxModal}
        saveMessageLoading={saveMessageLoading}
        primaryMsg={primaryMsg}
        setPrimaryMsg={setPrimaryMsg}
        secondaryMsg={secondaryMsg}
        setSecondaryMsg={setSecondaryMsg}
        handleUpdateWorkflowStepValue={handleUpdateWorkflowStepValue}
        workflowStepData={workflowStepData}
        msgErr={msgErr}
        altMsgErr={altMsgErr}
        setMsgErr={setMsgErr}
        setAltMsgErr={setAltMsgErr}
      />
      <DeleteConfirmationModal
        showDeleteModal={showDeleteStepModal}
        setDeleteShowModal={setShowDeleteStepModal}
        headingMessage={formatMessage({id: 'Delete Workflow Step'})}
        description={formatMessage({
          id: 'Are you sure you want to delete this step?',
        })}
        handleDelete={handleDeleteWorkflowStep}
        deleteLoading={deletingStep}
      />
    </>
  )
}

export {TreeNodeDropdown}
