import {Modal} from 'react-bootstrap'
import {BasicButton} from '../../../widgets/components/UI/BasicButton'
import {ToolTipUI} from '../../../widgets/components/UI/ToolTipUI'
import '../../styles/_campaign.scss'
import {useIntl} from 'react-intl'
import React, {useEffect, useState} from 'react'
import {
  checkChallenge,
  connectLinkedin,
  getLinkedinMessage,
  getPlans,
  postLinkedinMessage,
  putLinkedInOTP,
} from '../../../onboarding/core/_requests'
import {useNavigate} from 'react-router'
import {toast} from 'react-toastify'
import TextInput from '../../../widgets/components/Input/TextInput'
import {Form, Formik} from 'formik'
import * as Yup from 'yup'
import {CustomButton} from '../../../widgets/components/UI/CustomButton'
import {toAbsoluteUrl} from '../../../../../_metronic/helpers'

export const LinkedInModal = ({
  openLinkedInModal,
  setOpenLinkedInModal,
  setOpenLinkedIn,
  getProfileInfo,
}: {
  openLinkedInModal: boolean
  setOpenLinkedInModal: (value: boolean) => void
  setOpenLinkedIn: (value: boolean) => void
  getProfileInfo: () => void
}) => {
  const {formatMessage} = useIntl()
  const [openOtpModal, setOpenOtpModal] = useState<boolean>(false)
  const [loading, setLoading] = useState(false)
  const [loading1, setLoading1] = useState(false)
  const navigate = useNavigate()
  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  let intervalId: any
  const initialValues = {
    linkedinEmail: '' || email,
    linkedinPassword: '' || password,
  }
  const initialOtpValues = {
    otp: '',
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
      setEmail(values.linkedinEmail), setPassword(values.linkedinPassword)
      setLoading(true)
      const {
        data: {data, success, errors},
      } = await connectLinkedin(values.linkedinEmail, values.linkedinPassword)
      if (!success) {
        setLoading(false)
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      setLoading(false)
      console.log(err)
    }
  }
  const OtpSchema = Yup.object().shape({
    otp: Yup.string()
      .min(6, formatMessage({id: 'Minimum 6 characters'}))
      .max(6, formatMessage({id: 'Maximum 6 characters'}))
      .required(formatMessage({id: 'Otp is required'})),
  })
  const OtpValues = async (values: any) => {
    try {
      setLoading1(true)
      const {
        data: {data, success, errors},
      } = await putLinkedInOTP(values.otp)
      if (!success) {
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      console.log(err)
    }
  }
  const getCheckChallenge = async () => {
    try {
      const {
        data: {data, success, errors},
      } = await checkChallenge()
      if (success) {
        setOpenOtpModal(data.data)
      }
    } catch (err) {
      console.log(err)
    }
  }

  const getMessage = async () => {
    try {
      const {
        data: {data, success, errors},
      } = await getLinkedinMessage()
      if (success) {
        if (
          data.linkedInError != null &&
          data.linkedInError != 'Success' &&
          data.linkedInError != 'Invalid Username or Password' &&
          !data.linkedInError.includes('We could not connect you')
        ) {
          await postLinkedinMessage(data.linkedInError)
          setLoading1(false)
          toast.error(data.linkedInError)
        }
        if (data.linkedInError === 'Success') {
          await postLinkedinMessage(data.linkedInError)
          setOpenLinkedInModal(false)
          toast.success('Your linkedIn login is successful')
          setOpenLinkedIn(false)
          setLoading1(false)
          setLoading(false)
          setEmail('')
          setPassword('')
          getProfileInfo()
        }
        if (data.linkedInError === 'Invalid Username or Password') {
          await postLinkedinMessage(data.linkedInError)
          setLoading(false)
          toast.error(data.linkedInError)
        }
        if (data.linkedInError.includes('We could not connect you')) {
          await postLinkedinMessage(data.linkedInError)
          setLoading(false)
          setEmail('')
          setPassword('')
          toast.error(data.linkedInError)
        }
      }
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    if (openLinkedInModal) {
      const intervalId = setInterval(async () => {
        await getMessage()
      }, 5000)
      return () => {
        clearInterval(intervalId)
      }
    }
  }, [openLinkedInModal])
  useEffect(() => {
    if (openLinkedInModal) {
      intervalId = setInterval(async () => {
        await getCheckChallenge()
      }, 5000)
      return () => {
        clearInterval(intervalId)
      }
    }
  }, [openLinkedInModal])
  return (
    <>
      <Modal show={openLinkedInModal} aria-labelledby='contained-modal-title-vcenter' centered>
        <Modal.Body className='mx-10'>
          {!openOtpModal ? (
            <>
              <div className='d-flex flex-center '>
                <div className='text-center'>
                  {!loading ? (
                    <>
                      <div className='w-100'>
                        <img
                          src={toAbsoluteUrl('/media/logos/linkedinLogo.svg')}
                          height='40px'
                          width='100px'
                          alt='img_icon'
                          className='rounded-1 '
                        />
                        <span
                          style={{position: 'absolute', right: '0%', fontSize: 'x-large'}}
                          className='cursor-pointer'
                          onClick={() => {
                            setOpenLinkedInModal(false)
                            setLoading(false)
                          }}
                        >
                          x
                        </span>
                      </div>
                      <br />
                      <span className='font-size-14 fw-400'>
                        {formatMessage({id: 'Sign in with your LinkedIn credentials'})}
                      </span>
                    </>
                  ) : (
                    <>
                      <span className='fw-bold'>
                        {formatMessage({id: 'It can take few minutes'})}
                      </span>
                      <br />
                      <div className='mb-5 font-size-14'>
                        <span className='text-clre88'>
                          *
                          {formatMessage({
                            id: ` Please Don't close the browser or refresh the page`,
                          })}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>
              {!loading ? (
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
                      id: ' account and you can deactivate this connection in your settings anytime.',
                    })}
                  </div>
                  <Formik
                    initialValues={
                      initialValues || {linkedinEmail: email, linkedinPassword: password}
                    }
                    validationSchema={linkedinSchema}
                    onSubmit={linkedinConnect}
                    validateOnMount
                    enableReinitialize
                  >
                    {(formik) => {
                      return (
                        <Form>
                          <TextInput
                            fieldType={'text'}
                            fieldName={'linkedinEmail'}
                            formik={formik}
                            placeholder={formatMessage({id: 'Linkedin Email'})}
                            label={formatMessage({id: 'Linkedin Email'})}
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
                            {/* <div className='me-3'>
                              <BasicButton
                                height='40px'
                                border='none'
                                color='#F5F8FA'
                                textColor='#7E8299'
                                padding='12px 16px'
                                onClick={() => {
                                  setOpenLinkedInModal(false)
                                  setLoading(false)
                                }}
                                disabled={loading}
                                buttonText='Cancel'
                                minWidth={56}
                              />
                            </div> */}
                            <CustomButton
                              isSubmitting={formik.isSubmitting}
                              isValid={formik.isValid}
                              buttonText={formatMessage({id: 'Sign In'})}
                              loading={loading}
                              height={40}
                              marginButtom={'m-0'}
                              isdisable={loading}
                              width={100}
                            />
                          </div>
                        </Form>
                      )
                    }}
                  </Formik>
                </div>
              ) : (
                <>
                  <div>
                    <div className='d-flex justify-content-center'>
                      <img
                        src={toAbsoluteUrl('/media/avatars/internal.gif')}
                        height='250px'
                        width='225px'
                      />
                    </div>
                  </div>
                </>
              )}
            </>
          ) : (
            <>
              <div className='d-flex flex-center '>
                <div className='font-size-20 text-center'>
                  {!loading1 ? (
                    <>
                      <span className='fw-bold'>{formatMessage({id: 'Enter your OTP'})}</span>
                    </>
                  ) : (
                    <>
                      <span className='fw-bold'>
                        {formatMessage({id: 'It can take few minutes'})}
                      </span>
                      <br />
                      <div className='mb-5 font-size-14'>
                        <span className='text-clre88'>
                          *
                          {formatMessage({
                            id: ` Please Don't close the browser or refresh the page`,
                          })}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>
              {!loading1 ? (
                <div className='col-12 mt-10'>
                  <Formik
                    initialValues={initialOtpValues}
                    validationSchema={OtpSchema}
                    onSubmit={OtpValues}
                    validateOnMount
                  >
                    {(formik) => {
                      return (
                        <Form>
                          <TextInput
                            fieldType={'text'}
                            fieldName={'otp'}
                            formik={formik}
                            placeholder={formatMessage({id: 'Enter Your OTP'})}
                            label={formatMessage({id: 'Enter Your OTP '})}
                            toolTipText={formatMessage({id: 'GLOBAL.TOOLTIP.LINKEDIN.EMAIL'})}
                            isStarRequired={true}
                          />

                          <div className='d-flex justify-content-end'>
                            <div className='me-3'>
                              <BasicButton
                                height='40px'
                                border='none'
                                color='#F5F8FA'
                                textColor='#7E8299'
                                padding='12px 16px'
                                onClick={() => {
                                  setOpenOtpModal(false)
                                  setLoading1(false)
                                }}
                                buttonText='Cancel'
                                minWidth={56}
                                disabled={loading1}
                              />
                            </div>
                            <CustomButton
                              isSubmitting={formik.isSubmitting}
                              isValid={formik.isValid}
                              buttonText={formatMessage({id: 'Enter'})}
                              loading={loading1}
                              height={40}
                              marginButtom={'m-0'}
                              isdisable={loading1}
                            />
                          </div>
                        </Form>
                      )
                    }}
                  </Formik>
                </div>
              ) : (
                <>
                  <div>
                    <div className='d-flex justify-content-center'>
                      <img
                        src={toAbsoluteUrl('/media/avatars/internal.gif')}
                        height='250px'
                        width='225px'
                      />
                    </div>
                  </div>
                </>
              )}
            </>
          )}
        </Modal.Body>
      </Modal>
    </>
  )
}
