import React from 'react'
import {Modal} from 'react-bootstrap'
import {BasicButton} from '../../../widgets/components/UI/BasicButton'
import {ToolTipUI} from '../../../widgets/components/UI/ToolTipUI'
import '../../styles/_campaign.scss'
import {useIntl} from 'react-intl'
import {CampaignModalTab} from '../createCampaignSteps/CampaignModalTab'

export const AddLeadsModal = ({
  openLeadsModal,
  setOpenLeadsModal,
}: {
  openLeadsModal: boolean
  setOpenLeadsModal: (value: boolean) => void
}) => {
  const {formatMessage} = useIntl()
  return (
    <>
      <Modal
        show={openLeadsModal}
        onHide={() => setOpenLeadsModal(false)}
        aria-labelledby='contained-modal-title-vcenter'
        centered
      >
        <Modal.Header className='modal-head-leads' closeButton>
          <h2>{formatMessage({id: 'Add Leads'})}</h2>
        </Modal.Header>
        <Modal.Body>
          <div>
            <p>
              <label htmlFor='uploadLink' className='form-label custom-label-leads'>
                {formatMessage({id: 'Give your list a name'})}
              </label>
              <ToolTipUI tooltipText={formatMessage({id: 'GLOBAL.TOOLTIP.ADD_LEADS.NAME'})} />
            </p>
            <input
              type='text'
              className='custom-name-box'
              placeholder={formatMessage({id: 'Enter name...'})}
              required
            />
          </div>
          <div>
            <div className='fw-bold mt-7 text-center'>
              {formatMessage({id: 'How would you like to add leads?'})}
            </div>
            <CampaignModalTab />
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
              setOpenLeadsModal(false)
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
            buttonText='Create'
            minWidth={56}
            // onClick={()=>}
            // loading={renameLoading}
            // disabled={renameLoading || prevName === inputValue}
          />
        </Modal.Footer>
      </Modal>
    </>
  )
}
