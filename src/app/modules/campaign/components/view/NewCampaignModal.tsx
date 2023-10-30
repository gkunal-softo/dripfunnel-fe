import React from 'react'
import {Modal} from 'react-bootstrap'
import {BasicButton} from '../../../widgets/components/UI/BasicButton'
import {ToolTipUI} from '../../../widgets/components/UI/ToolTipUI'
import '../../styles/_campaign.scss'
import {useIntl} from 'react-intl'
import TextInput from '../../../widgets/components/Input/TextInput'
import {Formik} from 'formik'

export const NewCampaignModal = ({
  openCampaignModal,
  setOpenCampaignModal,
  campaignModalLoader,
  campaignName,
  setCampaignName,
  createCampaignName,
}: {
  openCampaignModal: boolean
  setOpenCampaignModal: (value: boolean) => void
  campaignModalLoader: boolean
  campaignName: string
  setCampaignName: (value: string) => void
  createCampaignName: () => Promise<void>
}) => {
  const {formatMessage} = useIntl()

  const initialValues = {
    name: '',
  }

  return (
    <>
      {/* <Modal
        show={openCampaignModal}
        onHide={() => setOpenCampaignModal(false)}
        aria-labelledby='contained-modal-title-vcenter'
        centered
      >
        <Modal.Header closeButton className='border-bottom-0 pb-0'>
          <div className='font-size-16 fw-bold'>{formatMessage({id: 'Create new campaign'})}</div>
        </Modal.Header>
        <Modal.Body>
          <div>
            <p className='mb-0'>
              <label htmlFor='uploadLink' className='form-label custom-label-campaign font-size-14'>
                {formatMessage({id: 'Enter name for campaign'})}
              </label>
            </p>
            <input
              type='text'
              className='custom-name-box ps-7'
              placeholder={formatMessage({id: 'Campaign name'})}
              onChange={(e) => setCampaignName(e.target.value)}
              value={campaignName}
            />
          </div>
        </Modal.Body>
        <Modal.Footer className='pt-0 border-top-0'>
          <div className='me-3'>
            <BasicButton
              height='40px'
              border='1px solid var(--orange-color)'
              color='#fff'
              textColor='var(--orange-color)'
              padding='12px 16px'
              onClick={() => {
                setOpenCampaignModal(false)
                setCampaignName('')
              }}
              buttonText='Cancel'
              minWidth={56}
            />
          </div>
          <BasicButton
            height='40px'
            border='none'
            color='#e88b5b'
            textColor='white'
            padding='12px 24px'
            buttonText='Create'
            minWidth={56}
            onClick={() => {
              createCampaignName()
            }}
            loading={campaignModalLoader}
            disabled={campaignModalLoader || campaignName === ''}
          />
        </Modal.Footer>
      </Modal> */}
      <Formik initialValues={initialValues} onSubmit={createCampaignName} validateOnMount>
        {(formik) => {
          return (
            <Modal
              show={openCampaignModal}
              onHide={() => setOpenCampaignModal(false)}
              aria-labelledby='contained-modal-title-vcenter'
              centered
            >
              <Modal.Header closeButton className='border-bottom-0 pb-0'>
                <div className='font-size-16 fw-bold'>
                  {formatMessage({id: 'Create new campaign'})}
                </div>
              </Modal.Header>
              <Modal.Body>
                <div>
                  {/* <p className='mb-0'>
        <label htmlFor='uploadLink' className='form-label custom-label-campaign font-size-14'>
          {formatMessage({id: 'Enter name for campaign'})}
        </label>
      </p>
      <input
        type='text'
        className='custom-name-box ps-7'
        placeholder={formatMessage({id: 'Campaign name'})}
        onChange={(e) => setCampaignName(e.target.value)}
        value={campaignName}
      /> */}
                  <TextInput
                    fieldType={'text'}
                    fieldName={'name'}
                    formik={formik}
                    placeholder={formatMessage({id: 'Campaign name'})}
                    label={formatMessage({id: 'Enter name for campaign'})}
                    toolTipText={formatMessage({id: 'GLOBAL.TOOLTIP.CMAM PAIGN'})}
                    isStarRequired={true}
                  />
                </div>
              </Modal.Body>
              <Modal.Footer className='pt-0 border-top-0'>
                <div className='me-3'>
                  <BasicButton
                    height='40px'
                    border='1px solid var(--orange-color)'
                    color='#fff'
                    textColor='var(--orange-color)'
                    padding='12px 16px'
                    onClick={() => {
                      setOpenCampaignModal(false)
                      setCampaignName('')
                    }}
                    buttonText='Cancel'
                    minWidth={56}
                  />
                </div>
                <BasicButton
                  height='40px'
                  border='none'
                  color='#e88b5b'
                  textColor='white'
                  padding='12px 24px'
                  buttonText='Create'
                  minWidth={56}
                  onClick={() => {
                    createCampaignName()
                  }}
                  loading={campaignModalLoader}
                  disabled={campaignModalLoader || campaignName === ''}
                />
              </Modal.Footer>
            </Modal>
          )
        }}
      </Formik>
    </>
  )
}
