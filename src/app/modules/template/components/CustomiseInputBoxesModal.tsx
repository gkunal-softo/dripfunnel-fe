import React, {Dispatch, SetStateAction} from 'react'
import {Modal} from 'react-bootstrap'
import {useIntl} from 'react-intl'
import {ToolTipUI} from '../../widgets/components/UI/ToolTipUI'
import {BasicButton} from '../../widgets/components/UI/BasicButton'

export const CustomiseInputBoxesModal = ({
  openInputBoxModal,
  setOpenInputBoxModal,
  saveMessageLoading,
  primaryMsg,
  setPrimaryMsg,
  secondaryMsg,
  setSecondaryMsg,
  handleUpdateWorkflowStepValue,
}: {
  openInputBoxModal: boolean
  setOpenInputBoxModal: Dispatch<SetStateAction<boolean>>
  saveMessageLoading: boolean
  primaryMsg: string
  setPrimaryMsg: Dispatch<SetStateAction<string>>
  secondaryMsg: string
  setSecondaryMsg: Dispatch<SetStateAction<string>>
  handleUpdateWorkflowStepValue: () => void
}) => {
  const {formatMessage} = useIntl()
  return (
    <>
      <Modal
        show={openInputBoxModal}
        onHide={() => {
          setOpenInputBoxModal(false)
        }}
        aria-labelledby='contained-modal-title-vcenter'
        centered
      >
        <Modal.Header closeButton>
          <h2>{formatMessage({id: 'Add Input Message'})}</h2>
        </Modal.Header>
        <Modal.Body>
          <div>
            <label htmlFor='uploadLink' className='form-label'>
              {formatMessage({id: 'Message'})}
            </label>
            <ToolTipUI tooltipText={formatMessage({id: 'GLOBAL.TOOLTIP.MESSAGE_NODE'})} />
            <textarea
              required
              className='form-control font-size-13 font-weight-400'
              id='w3review'
              name='w3review'
              placeholder={formatMessage({id: 'Message*'})}
              onChange={(e) => {
                setPrimaryMsg(e.target.value)
              }}
              value={primaryMsg}
            ></textarea>
          </div>
          <div className='mt-5'>
            <label htmlFor='uploadLink' className='form-label'>
              {formatMessage({id: 'Alternative Message'})}
            </label>
            <textarea
              required
              className='form-control font-size-13 font-weight-400'
              id='w3review'
              name='w3review'
              placeholder={formatMessage({id: 'Message*'})}
              onChange={(e) => {
                setSecondaryMsg(e.target.value)
              }}
              value={secondaryMsg}
            ></textarea>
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
              setOpenInputBoxModal(false)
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
              handleUpdateWorkflowStepValue()
            }}
            buttonText={formatMessage({id: 'Add Message'})}
            minWidth={56}
            loading={saveMessageLoading}
            disabled={saveMessageLoading || primaryMsg === '' || secondaryMsg === ''}
          />
        </Modal.Footer>
      </Modal>
    </>
  )
}
