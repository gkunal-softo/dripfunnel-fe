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
import {toAbsoluteUrl} from '../../../../../_metronic/helpers'
import {ButtonTypes} from '../../../widgets/core/_constants'
import {GlobalButton} from '../../../widgets/components/UI/GlobalButton'

export const LinkedInModal = ({
  openLinkedInModal,
  setOpenLinkedInModal,
  setOpenLinkedIn,
  getProfileInfo,
  checkButton,
}: {
  openLinkedInModal: boolean
  setOpenLinkedInModal: (value: boolean) => void
  setOpenLinkedIn: (value: boolean) => void
  getProfileInfo: () => void
  checkButton?: () => void
}) => {
  const {formatMessage} = useIntl()
  const [openOtpModal, setOpenOtpModal] = useState<boolean>(false)
  const [loading, setLoading] = useState(false)
  const [loading1, setLoading1] = useState(false)
  const [apiCall, setApiCall] = useState(false)
  const navigate = useNavigate()
  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [otpString, setOtpString] = useState<string>('')
  const [request, setRequest] = useState(false)
  const [response, setResponse] = useState<string>('')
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
      .required(formatMessage({id: 'LinkedIn User is required'})),
    linkedinPassword: Yup.string()
      .min(6, formatMessage({id: 'Minimum 6 characters'}))
      .max(50, formatMessage({id: 'Maximum 50 characters'}))
      .required(formatMessage({id: 'LinkedIn Password is required'})),
  })
  const linkedinConnect = async (values: any) => {
    try {
      setEmail(values.linkedinEmail), setPassword(values.linkedinPassword)
      setLoading(true)
      const {
        data: {data, success, errors},
      } = await connectLinkedin(values.linkedinEmail, values.linkedinPassword)
      if (success) {
        setApiCall(true)
      } else {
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
      if (values != 1) setLoading1(true)
      const {
        data: {data, success, errors},
      } = await putLinkedInOTP(values.otp || values)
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
        if (data.data) {
          setOtpString(data.message)
          await postLinkedinMessage(data.linkedInError)
          setRequest(false)
        }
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
        if (data.linkedInError == 'Success') {
          await postLinkedinMessage(data.linkedInError)
          toast.success('Login Successfully')
          setOpenLinkedIn(false)
          setLoading1(false)
          setLoading(false)
          setApiCall(false)
          setEmail('')
          setPassword('')
          getProfileInfo()
          if (checkButton) {
            checkButton()
          }
          setOpenLinkedInModal(false)
        }
        if (data.linkedInError === 'Invalid Username or Password') {
          await postLinkedinMessage(data.linkedInError)
          setLoading(false)
          setApiCall(false)
          setResponse(data.linkedInError)
          await responseCount()
        }
        if (data.linkedInError.includes('We could not connect you')) {
          await postLinkedinMessage(data.linkedInError)
          setLoading(false)
          setEmail('')
          setApiCall(false)
          setPassword('')
          setResponse(data.linkedInError)
          await responseCount()
        }
        if (data.linkedInError.includes('allow it request')) {
          // await postLinkedinMessage(data.linkedInError)
          setOpenOtpModal(true)
          setRequest(true)
        }
      }
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    if (apiCall) {
      const intervalId = setInterval(async () => {
        await getMessage()
      }, 5000)
      return () => {
        clearInterval(intervalId)
      }
    }
  }, [apiCall])
  useEffect(() => {
    if (apiCall) {
      intervalId = setInterval(async () => {
        await getCheckChallenge()
      }, 5000)
      return () => {
        clearInterval(intervalId)
      }
    }
  }, [apiCall])

  const responseCount = async () => {
    setTimeout(async () => {
      setResponse('')
    }, 5000)
  }
  return (
    <>
      <Modal show={openLinkedInModal} aria-labelledby='contained-modal-title-vcenter' centered>
        <Modal.Body className='mx-10'>
          {!openOtpModal ? (
            <>
              <div className='d-flex flex-center '>
                <div className='text-center'>
                  <>
                    {!loading && response == '' ? (
                      <>
                        <div className='w-100'>
                          <img
                            src={toAbsoluteUrl('/media/logos/linkedInLogo.svg')}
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
                        {response != '' ? (
                          <>
                            <div className='my-5'>
                              <span className='fw-bold font-size-20'>
                                {formatMessage({id: 'Warning'})}
                              </span>
                            </div>
                          </>
                        ) : (
                          <>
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
                          </>
                        )}
                      </>
                    )}
                  </>
                </div>
              </div>
              {!loading && response == '' ? (
                <div className='col-12 mt-10'>
                  <div className='font-size-14 mb-24px text-black '>
                    {formatMessage({
                      id: 'We require access to your LinkedIn to run campaigns from your account. Rest assured, our access is secure, encrypted, and you retain the option to disconnect at any time.',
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
                            placeholder={formatMessage({id: 'LinkedIn Email or Phone'})}
                            label={formatMessage({id: 'LinkedIn Email or Phone'})}
                            toolTipText={formatMessage({id: 'GLOBAL.TOOLTIP.LINKEDIN.EMAIL'})}
                            isStarRequired={true}
                          />
                          <TextInput
                            fieldType={'text'}
                            fieldName={'linkedinPassword'}
                            formik={formik}
                            isPassword={true}
                            placeholder={formatMessage({id: 'LinkedIn Password'})}
                            label={formatMessage({id: 'LinkedIn Password'})}
                            toolTipText={formatMessage({
                              id: 'GLOBAL.TOOLTIP.LINKEDIN.PASSWORD',
                            })}
                            isStarRequired={true}
                          />
                          <div className='d-flex'>
                            <div className='me-3 col-12 mb-4'>
                              <BasicButton
                                height='40px'
                                border='none'
                                color='#006699'
                                textColor='#FFFFFF'
                                padding='12px 16px'
                                width='100'
                                onClick={formik.handleSubmit}
                                disabled={!formik.isValid}
                                buttonText={formatMessage({id: 'Sign In'})}
                              />
                            </div>
                          </div>
                        </Form>
                      )
                    }}
                  </Formik>
                </div>
              ) : (
                <>
                  {response != '' ? (
                    <>
                      <div>
                        <div className='d-flex justify-content-center mt-5'>
                          <span className='fw-bold font-size-16'>{response}</span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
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
                    </>
                  )}
                </>
              )}
            </>
          ) : (
            <>
              {request ? (
                <>
                  <div className='d-flex flex-column flex-start mt-5 mx-10'>
                    <img
                      src={toAbsoluteUrl('/media/logos/linkedIn_logo.svg')}
                      height='32px'
                      width='32px'
                      alt='img_icon'
                      className='mb-2'
                    />
                    <span className='fw-bold font-size-24'>
                      {formatMessage({id: 'Check your LinkedIn App'})}
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <div className='d-flex flex-center'>
                    <div className='font-size-20 text-center'>
                      {!loading1 && response == '' ? (
                        <>
                          <span className='fw-bold'>{formatMessage({id: 'Enter your OTP'})}</span>
                          <br />
                          <span className='font-size-14'>
                            {formatMessage({
                              id: 'Please enter the OTP which you received on your ',
                            })}
                            {otpString}
                          </span>
                        </>
                      ) : (
                        <>
                          {response != '' ? (
                            <>
                              <div className='my-5'>
                                <span className='fw-bold font-size-20'>
                                  {formatMessage({id: 'Warning'})}
                                </span>
                              </div>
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
                        </>
                      )}
                    </div>
                  </div>
                </>
              )}
              {request ? (
                <>
                  <div className='d-flex flex-column flex-center mx-10 mt-5'>
                    <span>
                      {formatMessage({
                        id: 'We send a notification to your signed in devices. Open your Linkedin app and tap Yes to confirm your sign-in attempt.',
                      })}
                    </span>
                    <br />
                    <div className='mb-4 text-decoration-underline'>
                      <span className='fw-bold d-flex justify-content-center font-size-14'>
                        {formatMessage({id: 'OR'})}
                      </span>
                    </div>
                    <div className='d-flex justify-content-center'>
                      <span
                        className='fw-bold text-decoration-underline font-size-14'
                        style={{color: '#00519F'}}
                        onClick={() => {
                          OtpValues(1)
                        }}
                      >
                        {formatMessage({id: 'Verify with SMS'})}
                      </span>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  {!loading1 && response == '' ? (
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
                                <GlobalButton
                                  buttonText={formatMessage({id: 'Enter'})}
                                  buttonType={ButtonTypes.PRIMARY}
                                  onButtonClick={formik.handleSubmit}
                                  isDisable={formik.isSubmitting || !formik.isValid || loading1}
                                  isLoading={loading1}
                                />
                              </div>
                            </Form>
                          )
                        }}
                      </Formik>
                    </div>
                  ) : (
                    <>
                      {response != '' ? (
                        <>
                          <div>
                            <div className='d-flex justify-content-center mt-5'>
                              <span className='fw-bold font-size-16'>{response}</span>
                            </div>
                          </div>
                        </>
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
                </>
              )}
            </>
          )}
        </Modal.Body>
      </Modal>
    </>
  )
}
