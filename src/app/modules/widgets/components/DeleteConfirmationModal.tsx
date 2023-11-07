import React, {Dispatch, SetStateAction} from 'react'
import {Modal} from 'react-bootstrap'
import {useIntl} from 'react-intl'
import {BasicButton} from './UI/BasicButton'
import {useAuth} from '../../auth'

export const DeleteConfirmationModal = ({
  showDeleteModal,
  setDeleteShowModal,
  headingMessage,
  description,
  handleDelete,
  deleteLoading,
  id,
  formik,
  companyFolderContentId,
  activeContentId,
  isFullscreen,
}: {
  showDeleteModal: boolean
  setDeleteShowModal: Dispatch<SetStateAction<boolean>>
  headingMessage: string
  description: string
  handleDelete?: any
  deleteLoading?: boolean
  id?: any
  formik?: any
  companyFolderContentId?: any
  activeContentId?: any
  isFullscreen?: boolean
}) => {
  const {formatMessage} = useIntl()
  const ref = React.useRef<HTMLDivElement>(null)

  return (
    <>
      {isFullscreen ? (
        <div ref={ref}>
          <Modal
            show={showDeleteModal}
            onHide={() => setDeleteShowModal(false)}
            aria-labelledby='contained-modal-title-vcenter'
            centered
            container={ref.current}
          >
            <Modal.Header closeButton className='border-bottom-0'>
              <h2 className='text-black'>{formatMessage({id: headingMessage})}</h2>
            </Modal.Header>
            <Modal.Body className='py-1 font-size-14 text-black'>
              <p>
                {formatMessage({
                  id: description,
                })}
              </p>
            </Modal.Body>
            <Modal.Footer className='pt-0 border-top-0'>
              <BasicButton
                height='40px'
                border='1px solid var(--orange-color)'
                color='#fff'
                textColor='var(--orange-color)'
                padding='12px 16px'
                onClick={() => {
                  setDeleteShowModal(false)
                }}
                buttonText='Cancel'
                minWidth={56}
              />

              {headingMessage === 'Remove Image' && (
                <BasicButton
                  height='40px'
                  border='1px solid #FF0000'
                  color='#FF0000'
                  textColor='white'
                  padding='12px 24px'
                  onClick={() => {
                    handleDelete(formik)
                  }}
                  buttonText='Remove Image'
                  minWidth={56}
                  loading={deleteLoading}
                  disabled={deleteLoading}
                />
              )}

              {headingMessage !== 'Remove Image' && (
                <BasicButton
                  height='40px'
                  border='1px solid var(--orange-color)'
                  color='var(--orange-color)'
                  hoverColor='var(--orange-hover-color)'
                  textColor='#fff'
                  padding='12px 24px'
                  onClick={() => {
                    if (activeContentId === companyFolderContentId) {
                      handleDelete(id)
                    } else {
                      handleDelete(id)
                    }
                  }}
                  buttonText='Confirm Delete'
                  minWidth={56}
                  loading={deleteLoading}
                  disabled={deleteLoading}
                />
              )}
            </Modal.Footer>
          </Modal>
        </div>
      ) : (
        <Modal
          show={showDeleteModal}
          onHide={() => setDeleteShowModal(false)}
          aria-labelledby='contained-modal-title-vcenter'
          centered
        >
          <Modal.Header closeButton className='border-bottom-0'>
            <h2 className='text-black'>{formatMessage({id: headingMessage})}</h2>
          </Modal.Header>
          <Modal.Body className='py-1 font-size-14 text-black'>
            <p>
              {formatMessage({
                id: description,
              })}
            </p>
          </Modal.Body>
          <Modal.Footer className='pt-0 border-top-0'>
            <BasicButton
              height='40px'
              border='1px solid var(--orange-color)'
              color='#fff'
              textColor='var(--orange-color)'
              padding='12px 16px'
              onClick={() => {
                setDeleteShowModal(false)
              }}
              buttonText='Cancel'
              minWidth={56}
            />

            {headingMessage === 'Remove Image' && (
              <BasicButton
                height='40px'
                border='1px solid #FF0000'
                color='#FF0000'
                textColor='white'
                padding='12px 24px'
                onClick={() => {
                  handleDelete(formik)
                }}
                buttonText='Remove Image'
                minWidth={56}
                loading={deleteLoading}
                disabled={deleteLoading}
              />
            )}

            {headingMessage !== 'Remove Image' && (
              <BasicButton
                height='40px'
                border='1px solid var(--orange-color)'
                color='var(--orange-color)'
                hoverColor='var(--orange-hover-color)'
                textColor='#fff'
                padding='12px 24px'
                onClick={() => {
                  if (activeContentId === companyFolderContentId) {
                    handleDelete(id)
                  } else {
                    handleDelete(id)
                  }
                }}
                buttonText='Confirm Delete'
                minWidth={56}
                loading={deleteLoading}
                disabled={deleteLoading}
              />
            )}
          </Modal.Footer>
        </Modal>
      )}
    </>
  )
}
