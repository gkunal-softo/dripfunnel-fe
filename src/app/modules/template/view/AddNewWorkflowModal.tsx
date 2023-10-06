import React, {Dispatch, SetStateAction} from 'react'
import {Modal} from 'react-bootstrap'
import {useIntl} from 'react-intl'
import {ToolTipUI} from '../../widgets/components/UI/ToolTipUI'
import {BasicButton} from '../../widgets/components/UI/BasicButton'

export const AddNewWorkflowModal = ({
  openCreateWorkflowModal,
  setOpenCreateWorkflowModal,
  workflowName,
  setWorkflowName,
  handleAddNewWorkflow,
  workflowNameErr,
  setWorkflowNameErr,
  creatingWorkflow,
}: {
  openCreateWorkflowModal: boolean
  setOpenCreateWorkflowModal: Dispatch<SetStateAction<boolean>>
  workflowName: string
  setWorkflowName: Dispatch<SetStateAction<string>>
  handleAddNewWorkflow: (value: string) => void
  workflowNameErr: boolean
  setWorkflowNameErr: Dispatch<SetStateAction<boolean>>
  creatingWorkflow: boolean
}) => {
  const {formatMessage} = useIntl()
  return (
    <>
      <Modal
        show={openCreateWorkflowModal}
        onHide={() => {
          setOpenCreateWorkflowModal(false)
          setWorkflowNameErr(false)
        }}
        aria-labelledby='contained-modal-title-vcenter'
        centered
      >
        <Modal.Header closeButton>
          <h2>{formatMessage({id: 'New Workflow'})}</h2>
        </Modal.Header>
        <Modal.Body>
          <div>
            <label htmlFor='uploadLink' className='form-label'>
              {formatMessage({id: 'Enter name for workflow'})}
            </label>
            <ToolTipUI tooltipText={formatMessage({id: 'GLOBAL.TOOLTIP.CREATEWORKFLOW.NAME'})} />
            <input
              type='text'
              className={` ${
                workflowNameErr
                  ? 'form-control border border-danger font-size-13 font-weight-400'
                  : 'form-control font-size-13 font-weight-400'
              }`}
              placeholder='Enter workflow name'
              onChange={(e) => {
                setWorkflowName(e.target.value)
                setWorkflowNameErr(false)
              }}
            />
            {workflowNameErr && (
              <p className='text-danger'>{formatMessage({id: 'Error : Enter workflow name '})}</p>
            )}
          </div>
        </Modal.Body>
        <Modal.Footer>
          <BasicButton
            height='44px'
            border='none'
            color='#F5F8FA'
            textColor='#7E8299'
            padding='12px 16px'
            onClick={() => {
              setOpenCreateWorkflowModal(false)
              setWorkflowName('')
              setWorkflowNameErr(false)
            }}
            buttonText='Cancel'
            minWidth={56}
          />

          <BasicButton
            height='44px'
            border='1px solid #4776E6'
            color='#4776E6'
            textColor='white'
            padding='12px 24px'
            onClick={() => {
              handleAddNewWorkflow(workflowName)
              
            }}
            buttonText={formatMessage({id: 'Add Workflow'})}
            minWidth={56}
            loading={creatingWorkflow}
            disabled={creatingWorkflow}
          />
        </Modal.Footer>
      </Modal>
    </>
  )
}
