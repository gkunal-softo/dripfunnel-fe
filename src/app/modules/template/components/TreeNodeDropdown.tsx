/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC, useState} from 'react'
import {useIntl} from 'react-intl'
import '../styles/_template.scss'
import {CustomiseInputBoxesModal} from './CustomiseInputBoxesModal'
import {toast} from 'react-toastify'
import {updateWorkflowStep} from '../core/_requests'

const TreeNodeDropdown = ({
  isOpenTreeNode,
  workflowStepId,
}: {
  isOpenTreeNode: boolean
  workflowStepId: number | null
}) => {
  const {formatMessage} = useIntl()

  // useStates
  const [openInputBoxModal, setOpenInputBoxModal] = useState<boolean>(false)
  const [saveMessageLoading, setSaveMessageLoading] = useState<boolean>(false)
  const [primaryMsg, setPrimaryMsg] = useState<string>('')
  const [secondaryMsg, setSecondaryMsg] = useState<string>('')

  const handleUpdateWorkflowStepValue = async () => {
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
      } else {
        setOpenInputBoxModal(false)
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      setSaveMessageLoading(false)
      console.log(err)
    }
  }

  return (
    <>
      {isOpenTreeNode ? (
        <div className='menu menu-sub menu-sub-dropdown data-room-option-dropdown show tree-node-dropdown'>
          <div className='option-padding' onClick={() => setOpenInputBoxModal(true)}>
            <p className='mb-0 text-dark'>{formatMessage({id: 'Customise'})}</p>
          </div>

          <div className='separator border-gray-200'></div>
          <div className='option-padding'>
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
      />
    </>
  )
}

export {TreeNodeDropdown}
