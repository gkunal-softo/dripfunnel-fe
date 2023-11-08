import {Modal} from 'react-bootstrap'

export const DisconnectModal = ({
  openDisconnectModal,
  setOpenDisconnectModal,
}: {
  openDisconnectModal: boolean
  setOpenDisconnectModal: React.Dispatch<React.SetStateAction<boolean>>
}) => {
  return (
    <>
      {' '}
      <Modal
        show={openDisconnectModal}
        onHide={() => setOpenDisconnectModal(false)}
        aria-labelledby='contained-modal-title-vcenter'
        centered
      >
        <Modal.Body>
          <Modal.Body className='py-1 font-size-14 text-black'>
            {/* <p>
                {formatMessage({
                  id: description,
                })}
              </p> */}
          </Modal.Body>
        </Modal.Body>
      </Modal>
    </>
  )
}
