import React from 'react'
import {Modal} from 'react-bootstrap'
import {BasicButton} from '../../../widgets/components/UI/BasicButton'
import {ToolTipUI} from '../../../widgets/components/UI/ToolTipUI'
import '../../styles/_campaign.scss'
import {useIntl} from 'react-intl'
import {useNavigate} from 'react-router-dom'

export const NewCampaignModal = ({
  openCampaignModal,
  setOpenCampaignModal,
  campaignModalLoader,
  createCampaignName,
  campaignName,
  setCampaignName,
}: {
  openCampaignModal: boolean
  setOpenCampaignModal: (value: boolean) => void
  campaignModalLoader: boolean
  createCampaignName: () => void
  campaignName: string
  setCampaignName: (value: string) => void
}) => {
  const {formatMessage} = useIntl()
  const navigate = useNavigate()
  return (
    <>
      <Modal
        show={openCampaignModal}
        onHide={() => setOpenCampaignModal(false)}
        aria-labelledby='contained-modal-title-vcenter'
        centered
      >
        <Modal.Header className='modal-head-campaign' closeButton>
          <h2>{formatMessage({id: 'Campaign'})}</h2>
        </Modal.Header>
        <Modal.Body>
          <div>
            <p>
              <label htmlFor='uploadLink' className='form-label custom-label-campaign '>
                {formatMessage({id: 'Enter campaign name'})}
              </label>
              <ToolTipUI tooltipText={formatMessage({id: 'GLOBAL.TOOLTIP.CREATE_CAMPAIGN.NAME'})} />
            </p>
            <input
              type='text'
              className='custom-name-box'
              placeholder={formatMessage({id: 'Enter name for your campaign'})}
              onChange={(e) => setCampaignName(e.target.value)}
              value={campaignName}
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
            onClick={() => {
              setOpenCampaignModal(false)
              setCampaignName('')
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
            onClick={() => {
              navigate('create-flow')
              createCampaignName()
            }}
            loading={campaignModalLoader}
            disabled={campaignModalLoader || campaignName === ''}
          />
        </Modal.Footer>
      </Modal>
    </>
  )
}
