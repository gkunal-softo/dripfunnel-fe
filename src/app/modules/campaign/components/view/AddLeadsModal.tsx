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
  setleadListLoader,
  campaignId,
  getAllLeadList,
  leadListLoader,
}: {
  openLeadsModal: boolean
  setOpenLeadsModal: (value: boolean) => void
  setleadListLoader: React.Dispatch<React.SetStateAction<boolean>>
  campaignId: string | undefined
  getAllLeadList: () => Promise<void>
  leadListLoader: boolean
}) => {
  const {formatMessage} = useIntl()

  const initialValues = {
    name: '',
    linkedInURL: '',
  }

  const handleCreateLeadList = async (formik: any) => {
    try {
      setleadListLoader(true)
      if (campaignId) {
        const campaignValue = parseInt(campaignId, 10)
        const {
          data: {success, errors, data},
        } = await CreateLeadList(formik.values.name, formik.values.linkedInURL, campaignValue)
        if (success) {
          setleadListLoader(false)
          getAllLeadList()
          toast.success(formatMessage({id: 'Lead List Created successfully'}))
          setOpenLeadsModal(false)
        } else {
          setleadListLoader(false)
          errors.forEach((error: string) => {
            toast.error(formatMessage({id: error}))
          })
        }
      } else {
        setleadListLoader(false)
      }
    } catch (err) {
      setleadListLoader(false)
      console.log(err)
    }
  }

  const addLeadsValidationSchema = Yup.object().shape({
    name: Yup.string().trim().required('Name is required'),
    linkedInURL: Yup.string()
      .matches(/^https:\/\/www\.linkedin\.com\/.*/, 'Please enter valid url format')
      .required('LinkedIn URL is required'),
  })

  return (
    <>
      <Modal
        show={openLeadsModal}
        onHide={() => {
          setOpenLeadsModal(false)
        }}
        aria-labelledby='contained-modal-title-vcenter'
        centered
      >
        <Formik
          initialValues={initialValues}
          onSubmit={() => {}}
          validationSchema={addLeadsValidationSchema}
          validateOnMount={true}
        >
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
                      <TextInput
                        fieldType={'text'}
                        label={formatMessage({id: 'Give your list a name'})}
                        fieldName={'name'}
                        formik={formik}
                        placeholder={formatMessage({id: 'Enter name'})}
                        toolTipText={formatMessage({id: 'GLOBAL.TOOLTIP.ADD_LEADS.NAME'})}
                        isStarRequired={true}
                      />
                    </div>
                    <div>
                      <div className='fw-bold mt-7 text-center'>
                        {formatMessage({id: 'How would you like to add leads?'})}
                      </div>
                      <CampaignModalTab formik={formik} />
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
                      }}
                      buttonText='Cancel'
                      minWidth={56}
                    />

                    <CustomButton
                      isSubmitting={formik.isSubmitting}
                      isValid={formik.isValid}
                      buttonText={formatMessage({id: 'Create lead list'})}
                      width={2}
                      widthLoading={2}
                      height={40}
                      marginButtom={'m-0'}
                      onSubmit={() => handleCreateLeadList(formik)}
                      loading={leadListLoader}
                      isdisable={leadListLoader}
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
