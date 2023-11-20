import React from 'react'
import {Modal} from 'react-bootstrap'
import {BasicButton} from '../../../widgets/components/UI/BasicButton'
import {ToolTipUI} from '../../../widgets/components/UI/ToolTipUI'
import '../../styles/_campaign.scss'
import {useIntl} from 'react-intl'
import TextInput from '../../../widgets/components/Input/TextInput'
import {toast} from 'react-toastify'
import {useNavigate} from 'react-router-dom'
import {createCampaigns} from '../../core/_requests'
import {CampaignFormValue, newCampaignObject} from '../../core/_models'
import {CustomButton} from '../../../widgets/components/UI/CustomButton'
import * as Yup from 'yup'
import {Form, Formik} from 'formik'

export const NewCampaignModal = ({
  openCampaignModal,
  setOpenCampaignModal,
  campaignModalLoader,
  setCampaignName,
  setCampaignModalLoader,
  setNewCampaign,
}: {
  openCampaignModal: boolean
  setOpenCampaignModal: (value: boolean) => void
  campaignModalLoader: boolean
  campaignName: string
  setCampaignName: (value: string) => void
  setCampaignModalLoader: React.Dispatch<React.SetStateAction<boolean>>
  setNewCampaign: React.Dispatch<React.SetStateAction<newCampaignObject | undefined>>
}) => {
  const {formatMessage} = useIntl()
  const navigate = useNavigate()

  const campaignSchema = Yup.object().shape({
    campaignName: Yup.string()
      .min(3, formatMessage({id: 'Minimum 3 characters'}))
      .max(50, formatMessage({id: 'Maximum 50 characters'}))
      .required(formatMessage({id: 'Campaign name is required'})),
  })

  const createCampaignName = async (values: CampaignFormValue) => {
    try {
      setCampaignModalLoader(true)
      const {
        data: {success, errors, data},
      } = await createCampaigns(values.campaignName)
      if (success) {
        setCampaignModalLoader(false)
        setNewCampaign(data)
        toast.success(
          formatMessage({id: "Campaign created successfully and it's ready to be launched!"})
        )
        setCampaignName('')
        navigate(`create-flow/${data.campaignId}`)
      } else {
        setCampaignModalLoader(false)
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      setCampaignModalLoader(false)
      console.log(err)
    }
  }
  const initialValues = {
    campaignName: '',
  }

  return (
    <>
      <Modal
        show={openCampaignModal}
        onHide={() => setOpenCampaignModal(false)}
        aria-labelledby='contained-modal-title-vcenter'
        centered
      >
        <Formik
          initialValues={initialValues}
          onSubmit={createCampaignName}
          validationSchema={campaignSchema}
        >
          {(formik) => {
            return (
              <Form>
                <Modal.Header closeButton className='border-bottom-0 pb-0'>
                  <div className='font-size-16 fw-bold'>
                    {formatMessage({id: 'Create new campaign'})}
                  </div>
                </Modal.Header>
                <Modal.Body>
                  <div>
                    <TextInput
                      fieldType={'text'}
                      fieldName={'campaignName'}
                      formik={formik}
                      placeholder={formatMessage({id: 'Campaign name'})}
                      label={formatMessage({id: 'Enter name for campaign'})}
                      toolTipText={formatMessage({id: 'GLOBAL.TOOLTIP.CAMPAIGN.NAME'})}
                      isStarRequired={true}
                      margin={'mb-0'}
                    />
                  </div>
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
                        setOpenCampaignModal(false)
                        setCampaignName('')
                      }}
                      buttonText='Cancel'
                      minWidth={56}
                    />
                    <CustomButton
                      isSubmitting={formik.isSubmitting}
                      isValid={formik.isValid}
                      buttonText={formatMessage({id: 'Create'})}
                      loading={campaignModalLoader}
                      height={40}
                      marginButtom={'mb-0'}
                    />
                  </div>
                </Modal.Footer>
              </Form>
            )
          }}
        </Formik>
      </Modal>
    </>
  )
}
