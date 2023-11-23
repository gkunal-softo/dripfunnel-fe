import React, {Dispatch, SetStateAction} from 'react'
import {Modal} from 'react-bootstrap'
import {useIntl} from 'react-intl'
import {BasicButton} from '../../widgets/components/UI/BasicButton'
import {useAuth} from '../../../../app/modules/auth'

export const GeneralInfoModal = ({
  showGeneralInfoModal,
  setShowGeneralInfoModal,
  headingMessage,
  description,
  generalLoading,
  buttonText,
}: {
  showGeneralInfoModal: boolean
  setShowGeneralInfoModal: Dispatch<SetStateAction<boolean>>
  headingMessage: string
  description: string
  generalLoading: boolean
  buttonText: string
}) => {
  const {formatMessage} = useIntl()
  const {setShowBillingModal} = useAuth()

  return (
    <>
      <Modal
        show={showGeneralInfoModal}
        onHide={() => setShowGeneralInfoModal(false)}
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
            height='40px'
            border='none'
            color='#F5F8FA'
            textColor='#7E8299'
            padding='12px 16px'
            onClick={() => {
              setShowGeneralInfoModal(false)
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
              setShowGeneralInfoModal(false)
              setShowBillingModal(true)
            }}
            buttonText={buttonText}
            minWidth={56}
            loading={generalLoading}
            disabled={generalLoading}
          />
        </Modal.Footer>
      </Modal>
    </>
  )
}
