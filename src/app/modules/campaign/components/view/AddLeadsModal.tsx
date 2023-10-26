import React, {useState} from 'react'
import {Modal} from 'react-bootstrap'
import {BasicButton} from '../../../widgets/components/UI/BasicButton'
import {ToolTipUI} from '../../../widgets/components/UI/ToolTipUI'
import '../../styles/_campaign.scss'
import {useIntl} from 'react-intl'
import {CampaignModalTab} from '../createCampaignSteps/CampaignModalTab'
import * as Yup from 'yup'

export const AddLeadsModal = ({
  openLeadsModal,
  setOpenLeadsModal,
  handleCreateLeadList,
  leadListLoader,
  linkedInURL,
  setLinkedInURL,
  name,
  setName,
  leadListName,
  setleadListName,
  linkedinUrlFormat,
  setLinkedinUrlFormat,
}: {
  openLeadsModal: boolean
  setOpenLeadsModal: (value: boolean) => void
  handleCreateLeadList: () => {}
  leadListLoader: boolean
  linkedInURL: string
  setLinkedInURL: (value: string) => void
  name: string
  setName: (value: string) => void
  leadListName: boolean
  setleadListName: (value: boolean) => void
  linkedinUrlFormat: boolean
  setLinkedinUrlFormat: (value: boolean) => void
}) => {
  const {formatMessage} = useIntl()

  return (
    <>
      <Modal
        show={openLeadsModal}
        onHide={() => {
          setOpenLeadsModal(false)
          setName('')
          setLinkedInURL('')
        }}
        aria-labelledby='contained-modal-title-vcenter'
        centered
      >
        <Modal.Header closeButton className='border-bottom-0 pb-0'>
          <div className='font-size-16 fw-bold'>{formatMessage({id: 'Add new campaign'})}</div>
        </Modal.Header>
        <Modal.Body>
          <div>
            <p className='mb-0'>
              <label htmlFor='uploadLink' className='form-label custom-label-leads'>
                {formatMessage({id: 'Give your list a name'})}
              </label>
              <ToolTipUI tooltipText={formatMessage({id: 'GLOBAL.TOOLTIP.ADD_LEADS.NAME'})} />
            </p>
            <input
              type='text'
              className={`${leadListName ? 'border-danger' : ''} ps-6 custom-name-box`}
              placeholder={formatMessage({id: 'Enter name'})}
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                setleadListName(false)
              }}
            />
            {leadListName && (
              <p className='text-danger mt-1'>
                {formatMessage({id: 'Please enter lead list name'})}
              </p>
            )}
          </div>
          <div>
            <div className='fw-bold mt-7 text-center'>
              {formatMessage({id: 'How would you like to add leads?'})}
            </div>
            <CampaignModalTab
              linkedInURL={linkedInURL}
              setLinkedInURL={setLinkedInURL}
              linkedinUrlFormat={linkedinUrlFormat}
              setLinkedinUrlFormat={setLinkedinUrlFormat}
            />
          </div>
        </Modal.Body>
        <Modal.Footer className='pt-0 border-top-0'>
          <BasicButton
            height='44px'
            border='1px solid var(--orange-color)'
            color='#fff'
            textColor='var(--orange-color)'
            padding='12px 16px'
            onClick={() => {
              setOpenLeadsModal(false)
              setLinkedInURL('')
              setName('')
            }}
            buttonText='Cancel'
            minWidth={56}
          />

          <BasicButton
            height='44px'
            border='none'
            color='#e88b5b'
            textColor='white'
            padding='12px 24px'
            buttonText='Create a list'
            minWidth={56}
            onClick={() => handleCreateLeadList()}
            loading={leadListLoader}
            disabled={leadListLoader}
          />
        </Modal.Footer>
      </Modal>
    </>
  )
}
