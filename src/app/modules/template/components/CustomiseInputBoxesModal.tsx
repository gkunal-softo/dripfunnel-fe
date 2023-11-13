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
  msgErr,
  setMsgErr,
  isFullscreen,
}: {
  openInputBoxModal: boolean
  setOpenInputBoxModal: Dispatch<SetStateAction<boolean>>
  saveMessageLoading: boolean
  primaryMsg: string
  setPrimaryMsg: Dispatch<SetStateAction<string>>
  secondaryMsg: string
  setSecondaryMsg: Dispatch<SetStateAction<string>>
  handleUpdateWorkflowStepValue: () => void
  msgErr: boolean
  setMsgErr: Dispatch<SetStateAction<boolean>>
  isFullscreen: boolean
}) => {
  const {formatMessage} = useIntl()
  const textAreaRef = useRef<HTMLTextAreaElement | null>(null)
  const textAreaRefSecondaryMsg = useRef<HTMLTextAreaElement | null>(null)

  // useStates
  const [lastfocussedId, setLastfocussedId] = useState<string>('')

  const handleInputFocus = (event: any) => {
    if (event.target.id) {
      setLastfocussedId(event.target.id)
    }
  }

  const appendVariableToPrimaryMsg = (variable: string) => {
    const textarea = textAreaRef.current
    const textareaSecondary = textAreaRefSecondaryMsg.current
    if (lastfocussedId === 'message' && textarea) {
      const startPos = textarea!.selectionStart
      const endPos = textarea!.selectionEnd
      const currentText = textarea!.value

      const messageStart = currentText.substring(0, startPos)
      const messageEnd = currentText.substring(endPos, currentText.length)

      const updatedMsg = `${messageStart}${variable}${messageEnd}`

      setPrimaryMsg(updatedMsg)

      setTimeout(() => {
        const newSelectionStart = startPos + variable.length
        const newSelectionEnd = startPos + variable.length
        textarea!.selectionStart = newSelectionStart
        textarea!.selectionEnd = newSelectionEnd
        textarea!.focus()
      }, 0)
    } else if (lastfocussedId === 'alternateMsg' && textareaSecondary) {
      const startPos = textareaSecondary!.selectionStart
      const endPos = textareaSecondary!.selectionEnd
      const currentText = textareaSecondary!.value

      const messageStart = currentText.substring(0, startPos)
      const messageEnd = currentText.substring(endPos, currentText.length)

      const updatedMsg = `${messageStart}${variable}${messageEnd}`

      setSecondaryMsg(updatedMsg)

      setTimeout(() => {
        const newSelectionStart = startPos + variable.length
        const newSelectionEnd = startPos + variable.length
        textareaSecondary!.selectionStart = newSelectionStart
        textareaSecondary!.selectionEnd = newSelectionEnd
        textareaSecondary!.focus()
      }, 0)
    }
  }

  // useStates
  const [isOpenVariables, setIsOpenVariables] = useState<boolean>(false)
  const ref = React.useRef<HTMLDivElement>(null)
  return (
    <>
      {isFullscreen ? (
        <div ref={ref}>
          <Modal
            show={openInputBoxModal}
            onHide={() => {
              setOpenInputBoxModal(false)
              setMsgErr(false)
            }}
            aria-labelledby='contained-modal-title-vcenter'
            centered
            container={ref.current}
          >
            <Modal.Header closeButton>
              <h2>{formatMessage({id: 'Add Input Message'})}</h2>
            </Modal.Header>
            <Modal.Body>
              <div>
                <div className='d-flex justify-content-between'>
                  <button
                    className='variable-buttons'
                    onClick={() => appendVariableToPrimaryMsg(' %%first_name%% ')}
                  >
                    {formatMessage({id: 'First name'})}
                  </button>
                  <button
                    className='variable-buttons'
                    onClick={() => appendVariableToPrimaryMsg(' %%last_name%% ')}
                  >
                    {formatMessage({id: 'Last name'})}
                  </button>
                  <button
                    className='variable-buttons'
                    onClick={() => appendVariableToPrimaryMsg(' %%position%% ')}
                  >
                    {formatMessage({id: 'Position'})}
                  </button>
                </div>
                <div className='d-flex justify-content-between my-5'>
                  <button
                    className='variable-buttons'
                    onClick={() => appendVariableToPrimaryMsg(' %%company%% ')}
                  >
                    {formatMessage({id: 'Company'})}
                  </button>
                  <button
                    className='variable-buttons'
                    onClick={() => appendVariableToPrimaryMsg(' %%country%% ')}
                  >
                    {formatMessage({id: 'Country'})}
                  </button>
                  <OutsideClickHandler onOutsideClick={() => setIsOpenVariables(false)}>
                    <button
                      className='variable-buttons'
                      onClick={() => setIsOpenVariables(!isOpenVariables)}
                      disabled={lastfocussedId === 'alternateMsg'}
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
                  className={`form-control font-size-13 font-weight-400 ${
                    msgErr ? 'border border-danger' : ''
                  }`}
                  id='message'
                  name='message'
                  placeholder={formatMessage({id: 'Message *'})}
                  onChange={(e) => {
                    setPrimaryMsg(e.target.value)
                    setMsgErr(false)
                  }}
                  value={primaryMsg}
                  ref={textAreaRef}
                  onFocus={handleInputFocus}
                ></textarea>
                {msgErr && (
                  <p className='text-danger'>{formatMessage({id: 'Please enter message.'})}</p>
                )}
              </div>
              <div className='mt-5'>
                <label htmlFor='uploadLink' className='form-label'>
                  {formatMessage({id: 'Alternative Message'})}
                </label>
                <textarea
                  required
                  className='form-control font-size-13 font-weight-400'
                  id='alternateMsg'
                  name='alternateMsg'
                  placeholder={formatMessage({id: 'Alternative Message'})}
                  onChange={(e) => {
                    setSecondaryMsg(e.target.value)
                  }}
                  value={secondaryMsg}
                  ref={textAreaRefSecondaryMsg}
                  onFocus={handleInputFocus}
                ></textarea>
              </div>
            </Modal.Body>
            <Modal.Footer>
              <BasicButton
                height='40px'
                border='none'
                color='#F5F8FA'
                textColor='#7E8299'
                padding='12px 16px'
                onClick={() => {
                  setOpenInputBoxModal(false)
                  setMsgErr(false)
                }}
                buttonText='Cancel'
                minWidth={56}
              />

              <BasicButton
                height='40px'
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
                disabled={saveMessageLoading || msgErr}
              />
            </Modal.Footer>
          </Modal>
        </div>
      ) : (
        <Modal
          show={openInputBoxModal}
          onHide={() => {
            setOpenInputBoxModal(false)
            setMsgErr(false)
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
                  onClick={() => appendVariableToPrimaryMsg(' %%first_name%% ')}
                >
                  {formatMessage({id: 'First name'})}
                </button>
                <button
                  className='variable-buttons'
                  onClick={() => appendVariableToPrimaryMsg(' %%last_name%% ')}
                >
                  {formatMessage({id: 'Last name'})}
                </button>
                <button
                  className='variable-buttons'
                  onClick={() => appendVariableToPrimaryMsg(' %%position%% ')}
                >
                  {formatMessage({id: 'Position'})}
                </button>
              </div>
              <div className='d-flex justify-content-between my-5'>
                <button
                  className='variable-buttons'
                  onClick={() => appendVariableToPrimaryMsg(' %%company%% ')}
                >
                  {formatMessage({id: 'Company'})}
                </button>
                <button
                  className='variable-buttons'
                  onClick={() => appendVariableToPrimaryMsg(' %%country%% ')}
                >
                  {formatMessage({id: 'Country'})}
                </button>
                <OutsideClickHandler onOutsideClick={() => setIsOpenVariables(false)}>
                  <button
                    className='variable-buttons'
                    onClick={() => setIsOpenVariables(!isOpenVariables)}
                    disabled={lastfocussedId === 'alternateMsg'}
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
                className={`form-control font-size-13 font-weight-400 ${
                  msgErr ? 'border border-danger' : ''
                }`}
                id='message'
                name='message'
                placeholder={formatMessage({id: 'Message *'})}
                onChange={(e) => {
                  setPrimaryMsg(e.target.value)
                  setMsgErr(false)
                }}
                value={primaryMsg}
                ref={textAreaRef}
                onFocus={handleInputFocus}
              ></textarea>
              {msgErr && (
                <p className='text-danger'>{formatMessage({id: 'Please enter message.'})}</p>
              )}
            </div>
            <div className='mt-5'>
              <label htmlFor='uploadLink' className='form-label'>
                {formatMessage({id: 'Alternative Message'})}
              </label>
              <textarea
                required
                className='form-control font-size-13 font-weight-400'
                id='alternateMsg'
                name='alternateMsg'
                placeholder={formatMessage({id: 'Alternative Message'})}
                onChange={(e) => {
                  setSecondaryMsg(e.target.value)
                }}
                value={secondaryMsg}
                ref={textAreaRefSecondaryMsg}
                onFocus={handleInputFocus}
              ></textarea>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <BasicButton
              height='40px'
              border='none'
              color='#F5F8FA'
              textColor='#7E8299'
              padding='12px 16px'
              onClick={() => {
                setOpenInputBoxModal(false)
                setMsgErr(false)
              }}
              buttonText='Cancel'
              minWidth={56}
            />

            <BasicButton
              height='40px'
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
              disabled={saveMessageLoading || msgErr}
            />
          </Modal.Footer>
        </Modal>
      )}
    </>
  )
}
