import React, {useState} from 'react'
import {Modal} from 'react-bootstrap'
import {BasicButton} from '../../../widgets/components/UI/BasicButton'
import {ToolTipUI} from '../../../widgets/components/UI/ToolTipUI'
import '../../styles/_campaign.scss'
import {useIntl} from 'react-intl'
import {CampaignModalTab} from '../createCampaignSteps/CampaignModalTab'
import * as Yup from 'yup'
import {Form, Formik} from 'formik'
import {CreateLeadList} from '../../core/_requests'
import {toast} from 'react-toastify'
import TextInput from '../../../widgets/components/Input/TextInput'
import {CustomButton} from '../../../widgets/components/UI/CustomButton'

export const AddLeadsModal = ({
  openLeadsModal,
  setOpenLeadsModal,
  // handleCreateLeadList,
  leadListLoader,
  linkedInURL,
  setLinkedInURL,
  name,
  setName,
  leadListName,
  setleadListName,
  linkedinUrlFormat,
  setLinkedinUrlFormat,
  setleadListLoader,
  campaignId,
  getAllLeadList,
}: {
  openLeadsModal: boolean
  setOpenLeadsModal: (value: boolean) => void
  // handleCreateLeadList: () => {}
  leadListLoader: boolean
  linkedInURL: string
  setLinkedInURL: (value: string) => void
  name: string
  setName: (value: string) => void
  leadListName: boolean
  setleadListName: (value: boolean) => void
  linkedinUrlFormat: boolean
  setLinkedinUrlFormat: (value: boolean) => void
  setleadListLoader: React.Dispatch<React.SetStateAction<boolean>>
  campaignId: string | undefined
  getAllLeadList: () => Promise<void>
}) => {
  const {formatMessage} = useIntl()
  const [validInput, setValidInput] = useState<boolean>(false)

  const initialValues = {
    name: '',
    linkedInURL: '',
  }

  const handleCreateLeadList = async (values: any) => {
    console.log(values, ' vvv')
    // try {
    //   setleadListLoader(true)
    //   const isValidInput = await checkInput()
    //   if (campaignId && isValidInput) {
    //     const campaignValue = parseInt(campaignId, 10)
    //     const {
    //       data: {success, errors, data},
    //     } = await CreateLeadList(name, linkedInURL, campaignValue)
    //     if (success) {
    //       setleadListLoader(false)
    //       getAllLeadList()
    //       toast.success(formatMessage({id: 'Lead List Created successfully'}))
    //       setOpenLeadsModal(false)
    //       setLinkedInURL('')
    //       setName('')
    //     } else {
    //       setleadListLoader(false)
    //       errors.forEach((error: string) => {
    //         toast.error(formatMessage({id: error}))
    //       })
    //     }
    //   } else {
    //     setleadListLoader(false)
    //   }
    // } catch (err) {
    //   setleadListLoader(false)
    //   console.log(err)
    // }
  }
  const checkInput = async () => {
    const linkedInRegex = /^https:\/\/www\.linkedin\.com\/.*/
    if (name.trim() !== '' && linkedInRegex.test(linkedInURL)) {
      setValidInput(true)
      setleadListName(false)
      setLinkedinUrlFormat(false)
      return true
    } else if (name.trim() === '' && linkedInRegex.test(linkedInURL)) {
      setleadListName(true)
      setLinkedinUrlFormat(false)
    } else if (!linkedInRegex.test(linkedInURL) && name.trim() !== '') {
      setLinkedinUrlFormat(true)
      setleadListName(false)
    } else {
      setValidInput(false)
      setleadListName(true)
      setLinkedinUrlFormat(true)
      return false
    }
  }

  return (
    <>
      {/* <Modal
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
            height='40px'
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
            height='40px'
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
      </Modal> */}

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
        <Formik initialValues={initialValues} onSubmit={handleCreateLeadList}>
          {(formik) => {
            return (
              <>
                <Form>
                  <Modal.Header closeButton className='border-bottom-0 pb-0'>
                    <div className='font-size-16 fw-bold'>
                      {formatMessage({id: 'Add new campaign'})}
                    </div>
                  </Modal.Header>
                  <Modal.Body>
                    <div>
                      {/* <p className='mb-0'>
                        <label htmlFor='uploadLink' className='form-label custom-label-leads'>
                          {formatMessage({id: 'Give your list a name'})}
                        </label>
                        <ToolTipUI
                          tooltipText={formatMessage({id: 'GLOBAL.TOOLTIP.ADD_LEADS.NAME'})}
                        />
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
                      /> */}
                      <TextInput
                        fieldType={'text'}
                        label={formatMessage({id: 'Give your list a name'})}
                        fieldName={'name'}
                        formik={formik}
                        placeholder={formatMessage({id: 'Enter name'})}
                        toolTipText={formatMessage({id: 'GLOBAL.TOOLTIP.ADD_LEADS.NAME'})}
                        isStarRequired={true}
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
                        formik={formik}
                      />
                    </div>
                  </Modal.Body>
                  <Modal.Footer className='pt-0 border-top-0'>
                    <BasicButton
                      height='40px'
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
                    {/* <BasicButton
                      height='40px'
                      border='none'
                      color='#e88b5b'
                      textColor='white'
                      padding='12px 24px'
                      buttonText='Create a list'
                      minWidth={56}
                      onClick={handleCreateLeadList}
                      loading={leadListLoader}
                      disabled={leadListLoader}
                    /> */}

                    <CustomButton
                      isSubmitting={formik.isSubmitting}
                      isValid={formik.isValid}
                      buttonText={formatMessage({id: 'Create a list'})}
                      // loading={loading}
                      width={2}
                      widthLoading={2}
                      height={40}
                      marginButtom={'m-0'}
                    />
                  </Modal.Footer>
                </Form>
              </>
            )
          }}
        </Formik>
      </Modal>
    </>
  )
}
