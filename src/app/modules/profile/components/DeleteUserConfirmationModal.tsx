import React from 'react'
import {Modal} from 'react-bootstrap'
import {useIntl} from 'react-intl'
import {BasicButton} from '../../widgets/components/UI/BasicButton'
import {CustomButton} from '../../widgets/components/UI/CustomButton'

export const DeleteUserConfirmationModal = ({
  confirmModalShow,
  setDeleteUserModalShow,
  deleteUser,
  deleteUserLoading,
}: {
  confirmModalShow: boolean
  setDeleteUserModalShow: (show: boolean) => void
  deleteUser: any
  deleteUserLoading: boolean
}) => {
  const {formatMessage} = useIntl()
  return (
    <Modal
      show={confirmModalShow}
      onHide={() => setDeleteUserModalShow(false)}
      aria-labelledby='contained-modal-title-vcenter'
      centered
    >
      <Modal.Header closeButton className='border-bottom-0'>
        <h2 className='text-black'>{formatMessage({id: 'Delete User'})}</h2>
      </Modal.Header>
      <Modal.Body className='py-1 font-size-14 text-black'>
        <p>{formatMessage({id: 'All data related to user will be deleted permanently'})}</p>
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
              setDeleteUserModalShow(false)
            }}
            buttonText='Cancel'
            minWidth={56}
          />
          <BasicButton
            height='40px'
            color='var(--orange-color)'
            textColor='#fff'
            padding='12px 16px'
            loading={deleteUserLoading}
            onClick={deleteUser}
            buttonText='Confirm'
            minWidth={56}
          />
        </div>
      </Modal.Footer>
    </Modal>
  )
}
