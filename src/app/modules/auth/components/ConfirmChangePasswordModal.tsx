import React from 'react'
import {Modal} from 'react-bootstrap'
import {useIntl} from 'react-intl'
import {BasicButton} from '../../widgets/components/UI/BasicButton'
import {CustomButton} from '../../widgets/components/UI/CustomButton'

export const ConfirmChangePasswordModal = ({
  confirmModalShow,
  setConfirmModalShow,
  getForgotedPassword,
  changePasswordLoading,
}: {
  confirmModalShow: boolean
  setConfirmModalShow: (show: boolean) => void
  getForgotedPassword: any
  changePasswordLoading: boolean
}) => {
  const {formatMessage} = useIntl()
  return (
    <Modal
      show={confirmModalShow}
      onHide={() => setConfirmModalShow(false)}
      aria-labelledby='contained-modal-title-vcenter'
      centered
    >
      <Modal.Header closeButton className='border-bottom-0'>
        <h2 className='text-dark text-white'>{formatMessage({id: 'Forgot your password?'})}</h2>
      </Modal.Header>
      <Modal.Body className='py-1 font-size-14 text-dark text-white'>
        <p>{formatMessage({id: "We'll email you a link to reset your password."})}</p>
      </Modal.Body>
      <Modal.Footer className='pt-0 border-top-0'>
        <div className='w-100 d-flex justify-content-end gap-3'>
          <BasicButton
            height='40px'
            border='1px solid var(--orange-color)'
            color='#fff'
            textColor='var(--orange-color)'
            padding='12px 16px'
            onClick={() => {
              setConfirmModalShow(false)
            }}
            buttonText='Cancel'
            minWidth={56}
          />
          <BasicButton
            height='40px'
            color='var(--orange-color)'
            textColor='#fff'
            padding='12px 16px'
            loading={changePasswordLoading}
            onClick={getForgotedPassword}
            buttonText='Confirm'
            minWidth={56}
          />
        </div>
      </Modal.Footer>
    </Modal>
  )
}
