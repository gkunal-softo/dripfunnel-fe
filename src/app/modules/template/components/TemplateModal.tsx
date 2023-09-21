import {Modal} from 'react-bootstrap'
import {BasicButton} from '../../widgets/components/UI/BasicButton'
import {useIntl} from 'react-intl'
import {ToolTipUI} from '../../widgets/components/UI/ToolTipUI'

export const TemplateModal = ({openTemplateModal,setOpenTemplateModal}:{openTemplateModal:boolean,setOpenTemplateModal:(value:boolean)=>void}) => {
  const {formatMessage} = useIntl()
 
  return (
    <>
      <Modal
        show={openTemplateModal}
        onHide={() => setOpenTemplateModal(false)}
        aria-labelledby='contained-modal-title-vcenter'
        centered
      >
        <Modal.Header closeButton>
          <h2>{formatMessage({id: 'heading'})}</h2>
        </Modal.Header>
        <Modal.Body>
          <div>
            <label htmlFor='uploadLink' className='form-label'>
              {formatMessage({id: 'Title'})}
            </label>
            <ToolTipUI
              tooltipText={formatMessage({id: 'GLOBAL.TOOLTIP.CREATEFOLDER.FOLDERNAME'})}
            />
          </div>
        </Modal.Body>
        <Modal.Footer>
          <BasicButton
            height='44px'
            border='none'
            color='#F5F8FA'
            textColor='#7E8299'
            padding='12px 16px'
            onClick={() => {}}
            buttonText='Cancel'
            minWidth={56}
          />

          <BasicButton
            height='44px'
            border='1px solid #4776E6'
            color='#4776E6'
            textColor='white'
            padding='12px 24px'
            onClick={() => {}}
            buttonText='Do'
            minWidth={56}
            // loading={}
            // disabled={}
          />
        </Modal.Footer>
      </Modal>
    </>
  )
}
