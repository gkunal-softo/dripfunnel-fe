import {Modal} from 'react-bootstrap'
import {BasicButton} from '../../../widgets/components/UI/BasicButton'
import {ToolTipUI} from '../../../widgets/components/UI/ToolTipUI'
import '../../styles/_campaign.scss'
import {useIntl} from 'react-intl'
import React, {useEffect, useState} from 'react'
import {connectLinkedin, getPlans} from '../../../onboarding/core/_requests'
import {useNavigate} from 'react-router'
import {useAuth} from '../../../auth'
import useGetBillingData from '../../../../hooks/useGetBillingData'
import {updateBillingAccess} from '../../../profile/core/_requests'
import {toast} from 'react-toastify'
import TextInput from '../../../widgets/components/Input/TextInput'
import {Form, Formik} from 'formik'
import * as Yup from 'yup'
import {CustomButton} from '../../../widgets/components/UI/CustomButton'

export const LinkedInModal = ({
  openLinkedInModal,
  setOpenLinkedInModal,
}: {
  openLinkedInModal: boolean
  setOpenLinkedInModal: (value: boolean) => void
}) => {
  const {formatMessage} = useIntl()
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const initialValues = {
    linkedinEmail: '',
    linkedinPassword: '',
  }
  const linkedinSchema = Yup.object().shape({
    linkedinEmail: Yup.string()
      .max(50, formatMessage({id: 'Maximum 50 characters'}))
      .required(formatMessage({id: 'Linkedin User is required'})),
    linkedinPassword: Yup.string()
      .min(6, formatMessage({id: 'Minimum 6 characters'}))
      .max(50, formatMessage({id: 'Maximum 50 characters'}))
      .required(formatMessage({id: 'Linkedin Password is required'})),
  })
  const linkedinConnect = async (values: any) => {
    try {
      setLoading(true)
      const {
        data: {data, success, errors},
      } = await connectLinkedin(values.linkedinEmail, values.linkedinPassword)
      if (success) {
        setLoading(false)
        setOpenLinkedInModal(false)
      } else {
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      setOpenLinkedInModal(false)
      setLoading(false)
      console.log(err)
    }
  }
  return (
    <>
      <Modal
        show={openLinkedInModal}
        onHide={() => setOpenLinkedInModal(false)}
        aria-labelledby='contained-modal-title-vcenter'
        centered
      >
        <Modal.Body>
          <div className='d-flex flex-center '>
            <div className='font-size-20 text-center'>
              <span className='fw-bold'>{formatMessage({id: 'Enter your Linkedin'})}</span>
              <br />
              <span>{formatMessage({id: ' Login and Password'})}</span>
            </div>
          </div>
          <div className='col-12 mt-10'>
            <div className='font-size-14 mb-24px'>
              <span className='fw-bold'>
                {formatMessage({id: 'Your Linkedin credentials are fully encrypted'})}
              </span>
              {formatMessage({
                id: ' and required to perform automated actions in background.',
              })}
              <span className='fw-bold'>
                {formatMessage({
                  id: ' We do not have direct access and control over your Linkedin',
                })}
              </span>
              {formatMessage({
                id: ' account and you can deactivate this connection in your settings anytime',
              })}
            </div>
            <Formik
              initialValues={initialValues}
              validationSchema={linkedinSchema}
              onSubmit={linkedinConnect}
              validateOnMount
            >
              {(formik) => {
                return (
                  <Form>
                    <TextInput
                      fieldType={'text'}
                      fieldName={'linkedinEmail'}
                      formik={formik}
                      placeholder={formatMessage({id: 'Linkedin User'})}
                      label={formatMessage({id: 'Linkedin User'})}
                      toolTipText={formatMessage({id: 'GLOBAL.TOOLTIP.LINKEDIN.EMAIL'})}
                      isStarRequired={true}
                    />
                    <TextInput
                      fieldType={'text'}
                      fieldName={'linkedinPassword'}
                      formik={formik}
                      isPassword={true}
                      placeholder={formatMessage({id: 'Linkedin Password'})}
                      label={formatMessage({id: 'Linkedin Password'})}
                      toolTipText={formatMessage({
                        id: 'GLOBAL.TOOLTIP.LINKEDIN.PASSWORD',
                      })}
                      isStarRequired={true}
                    />
                    <div className='d-flex justify-content-end'>
                      <CustomButton
                        isSubmitting={formik.isSubmitting}
                        isValid={formik.isValid}
                        buttonText={formatMessage({id: 'Continue'})}
                        loading={loading}
                        height={48}
                        marginButtom={'m-0'}
                      />
                    </div>
                  </Form>
                )
              }}
            </Formik>
          </div>
        </Modal.Body>
      </Modal>
    </>
  )
}
