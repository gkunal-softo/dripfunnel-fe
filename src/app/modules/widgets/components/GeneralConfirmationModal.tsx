import React, {Dispatch, SetStateAction} from 'react'
import {Modal} from 'react-bootstrap'
import {useIntl} from 'react-intl'
import {BasicButton} from './UI/BasicButton'

export const GeneralConfirmationModal = ({
  showGeneralModal,
  setGeneralShowModal,
  headingMessage,
  description,
  handleConfirm,
  generalLoading,
  buttonText,
}: {
  showGeneralModal: boolean
  setGeneralShowModal: Dispatch<SetStateAction<boolean>>
  headingMessage: string
  description: string
  handleConfirm: any
  generalLoading: boolean
  buttonText: string
}) => {
  const {formatMessage} = useIntl()

  return (
    <Modal
      show={showGeneralModal}
      onHide={() => setGeneralShowModal(false)}
      aria-labelledby='contained-modal-title-vcenter'
      centered
    >
      <Modal.Header closeButton>
        <h2>{formatMessage({id: headingMessage})}</h2>
      </Modal.Header>
      <Modal.Body>
        <p>
          {formatMessage({
            id: description,
          })}
        </p>
      </Modal.Body>
      <Modal.Footer>
        <BasicButton
          height='44px'
          border='none'
          color='#F5F8FA'
          textColor='#7E8299'
          padding='12px 16px'
          onClick={() => {
            setGeneralShowModal(false)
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
            handleConfirm()
          }}
          buttonText={buttonText}
          minWidth={56}
          loading={generalLoading}
          disabled={generalLoading}
        />
      </Modal.Footer>
    </Modal>
  )
}
