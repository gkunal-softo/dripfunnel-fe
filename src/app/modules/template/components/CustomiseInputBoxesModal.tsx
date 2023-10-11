import React, {Dispatch, SetStateAction, useRef, useState} from 'react'
import {Modal} from 'react-bootstrap'
import {useIntl} from 'react-intl'
import {ToolTipUI} from '../../widgets/components/UI/ToolTipUI'
import {BasicButton} from '../../widgets/components/UI/BasicButton'
import {VariablesMoreOption} from './VariablesMoreOption'
import {toAbsoluteUrl} from '../../../../_metronic/helpers'
import OutsideClickHandler from 'react-outside-click-handler'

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
  const textAreaRef = useRef<HTMLTextAreaElement | null>(null)
  const appendVariableToPrimaryMsg = (variable: string) => {
    const textarea = textAreaRef.current
    if (textarea) {
      const startPos = textarea.selectionStart
      const endPos = textarea.selectionEnd
      setPrimaryMsg((prevMsg) => {
        const messageStart = prevMsg.substring(0, startPos)
        const messageEnd = prevMsg.substring(endPos, prevMsg.length)
        return `${messageStart}${variable}${messageEnd}`
      })
      textarea.selectionStart = startPos + variable.length
      textarea.selectionEnd = startPos + variable.length
      textarea.focus()
    }
  }

  // useStates
  const [isOpenVariables, setIsOpenVariables] = useState<boolean>(false)

  return (
    <>
      <Modal
        show={openInputBoxModal}
        onHide={() => {
          setOpenInputBoxModal(false)
          setPrimaryMsg('')
          setSecondaryMsg('')
        }}
        aria-labelledby='contained-modal-title-vcenter'
        centered
      >
        <Modal.Header closeButton>
          <h2>{formatMessage({id: 'Add Input Message'})}</h2>
        </Modal.Header>
        <Modal.Body>
          <div>
            <div className='d-flex justify-content-between'>
              <button
                className='variable-buttons'
                onClick={() => appendVariableToPrimaryMsg('%%first_name%%')}
              >
                {formatMessage({id: 'First name'})}
              </button>
              <button
                className='variable-buttons'
                onClick={() => appendVariableToPrimaryMsg('%%last_name%%')}
              >
                {formatMessage({id: 'Last name'})}
              </button>
              <button
                className='variable-buttons'
                onClick={() => appendVariableToPrimaryMsg('%%position%%')}
              >
                {formatMessage({id: 'Position'})}
              </button>
            </div>
            <div className='d-flex justify-content-between my-5'>
              <button
                className='variable-buttons'
                onClick={() => appendVariableToPrimaryMsg('%%company%%')}
              >
                {formatMessage({id: 'Company'})}
              </button>
              <button
                className='variable-buttons'
                onClick={() => appendVariableToPrimaryMsg('%%country%%')}
              >
                {formatMessage({id: 'Country'})}
              </button>
              <OutsideClickHandler onOutsideClick={() => setIsOpenVariables(false)}>
                <button
                  className='variable-buttons'
                  onClick={() => setIsOpenVariables(!isOpenVariables)}
                >
                  {formatMessage({id: 'More'})}
                  <img
                    className='ms-2'
                    src={toAbsoluteUrl('/media/icons/investor/DownArrow.svg')}
                  />
                </button>
                <VariablesMoreOption
                  isOpenVariables={isOpenVariables}
                  appendVariableToPrimaryMsg={appendVariableToPrimaryMsg}
                />
              </OutsideClickHandler>
            </div>
          </div>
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
              ref={textAreaRef}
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
