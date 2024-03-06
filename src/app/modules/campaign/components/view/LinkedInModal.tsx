import {Modal} from 'react-bootstrap'
import '../../styles/_campaign.scss'
import {useIntl} from 'react-intl'
import React, {useEffect, useState} from 'react'
import {
  checkChallenge,
  connectLinkedin,
  getLinkedinMessage,
  postLinkedinMessage,
  putLinkedInOTP,
} from '../../../onboarding/core/_requests'
import {useNavigate} from 'react-router'
import {toast} from 'react-toastify'
import TextInput from '../../../widgets/components/Input/TextInput'
import {Form, Formik} from 'formik'
import * as Yup from 'yup'
import {toAbsoluteUrl} from '../../../../../_metronic/helpers'
import {GlobalButton} from '../../../widgets/components/UI/GlobalButton'
import {ButtonTypes} from '../../../widgets/core/_constants'
import {profileData, updateProfileInfo} from '../../../profile/core/_requests'
import {cancelLinkedInOnboarding} from '../../core/_requests'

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
  const [cancelOnboardingBtnLoading, setCancelOnboardingBtnLoading] = useState(false)
  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [otpString, setOtpString] = useState<string>('')
  const [request, setRequest] = useState(false)
  const [response, setResponse] = useState<string>('')
  const [isPhoneModal, setIsPhoneModal] = useState(false)
  const [contact, setContact] = useState<string>('')
  const [anotherButton, setAnotherButton] = useState(false)
  const [isContactButtonLoading, setIsContactButtonLoading] = useState(false)
  let intervalId: any
  let initialValues = {
    linkedinEmail: '' || email,
    linkedinPassword: '' || password,
  }
  const phoneInitialValues = {
    contact: ' ' || contact,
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
      setResponse('')
      setLoading(true)
      setAnotherButton(true)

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
    } finally {
      setCancelOnboardingBtnLoading(false)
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
      if (values != 1) {
        setLoading1(true)
        setAnotherButton(true)
      }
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
        if (data.data) {
          setOpenOtpModal(true)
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
          toast.success(
            formatMessage({
              id: 'LinkedIn account connected successfully.',
            })
          )
          const {
            data: {success, data: profile, errors},
          } = await profileData()
          if (profile.contact == null) {
            setIsPhoneModal(true)
          } else {
            setOpenLinkedIn(false)
            setOpenLinkedInModal(false)
          }
          setLoading1(false)
          setLoading(false)
          setApiCall(false)
          setEmail('')
          setPassword('')
          getProfileInfo()
          if (checkButton) {
            checkButton()
          }
        } else if (data.linkedInError === 'Invalid Username or Password') {
          setLoading(false)
          setApiCall(false)
          setResponse(data.linkedInError)
          await postLinkedinMessage(data.linkedInError)
        } else if (data.linkedInError.includes('We could not connect you')) {
          await postLinkedinMessage(data.linkedInError)
          setLoading(false)
          setEmail('')
          setApiCall(false)
          setPassword('')
          setResponse(data.linkedInError)
          await responseCount()
        } else if (data.linkedInError.includes('In app verification is failed. Please try again')) {
          setLoading(false)
          setEmail('')
          setApiCall(false)
          setPassword('')
          setResponse(data.linkedInError)
          setOpenOtpModal(false)
          await postLinkedinMessage(data.linkedInError)
          await responseCount()
        } else if (data.linkedInError.includes('authenticator app') && data.linkedInOtp == null) {
          setOpenOtpModal(true)
          setRequest(true)
        } else if (data.linkedInError.includes('authenticator app') && data.linkedInOtp !== null) {
          setOpenOtpModal(false)
          setRequest(false)
        } else {
          setOpenOtpModal(true)
          setRequest(false)
          setLoading1(false)
          setLoading(false)
          setResponse('')
        }
      }
    } catch (err) {
      console.log(err)
    }
  }

  const handleTryAnotherButton = async () => {
    setCancelOnboardingBtnLoading(true)
    try {
      const {
        data: {data},
      } = await cancelLinkedInOnboarding()

      if (data) {
        toast.success(formatMessage({id: 'Onboarding Cancelled Successfully'}))
        setCancelOnboardingBtnLoading(false)
        setEmail('')
        setPassword('')
      }
    } catch (err) {
    } finally {
      setLoading(false)
      setCancelOnboardingBtnLoading(false)
      setApiCall(false)
      setAnotherButton(false)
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

  const phoneSchema = Yup.object().shape({
    contact: Yup.string()
      .min(6, formatMessage({id: 'Minimum 6 digits'}))
      .max(10, formatMessage({id: 'Maximum 10 digits'})),
  })

  const updateDetails = async (value: any) => {
    setIsContactButtonLoading(true)
    try {
      let {
        data: {success, data, errors},
      } = await profileData()
      if (success) {
        data.contact = value.contact
        let {
          data: {success, errors},
        } = await updateProfileInfo({...data})
        if (success) {
          toast.success(formatMessage({id: 'Contact updated successfully'}))
          setIsContactButtonLoading(false)
          setOpenLinkedIn(false)
          setOpenLinkedInModal(false)
        }
      }
    } catch (error) {
      toast.error(formatMessage({id: 'Something went wrong'}))
      setIsContactButtonLoading(false)
    }
  }
  return (
    <>
      <Modal show={openLinkedInModal} aria-labelledby='contained-modal-title-vcenter' centered>
        {!isPhoneModal ? (
          <Modal.Body className='mx-10'>
            {!openOtpModal ? (
              <>
                <div className='d-flex flex-center '>
                  <div className='text-center'>
                    <>
                      {!loading ? (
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
                          <>
                            <span className='fw-bold'>
                              {formatMessage({id: 'It can take few minutes'})}
                            </span>
                            <br />
                            <div className='mb-5 font-size-14'>
                              <span className='text-clre88'>
                                *
                                {formatMessage({
                                  id: ` Please don't close the browser or refresh the page`,
                                })}
                              </span>
                            </div>
                          </>
                        </>
                      )}
                    </>
                  </div>
                </div>
                {!loading ? (
                  <div className='col-12 mt-10'>
                    <div className='font-size-14 mb-24px text-color '>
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
                            <div className='mb-2'>
                              <span style={{color: 'red'}}>{response}</span>
                            </div>
                            <div className='d-flex'>
                              <div className='me-3 col-12 mb-4'>
                                <button
                                  className='btn d-flex align-items-center justify-content-center custom-button-property w-100 linkedin-login'
                                  disabled={!formik.isValid}
                                >
                                  <span>{formatMessage({id: 'Sign In'})}</span>
                                </button>
                              </div>
                            </div>
                          </Form>
                        )
                      }}
                    </Formik>
                  </div>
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
                      {anotherButton && (
                        <>
                          <div className='mb-3 text-center'>Trouble signing in?</div>
                          <div className='d-flex justify-content-center'>
                            <GlobalButton
                              buttonText={formatMessage({id: 'Try Another Account'})}
                              buttonType={ButtonTypes.SECONDARY}
                              isLoading={cancelOnboardingBtnLoading}
                              isDisable={cancelOnboardingBtnLoading}
                              onButtonClick={handleTryAnotherButton}
                            />
                          </div>
                        </>
                      )}
                    </>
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
                                      id: ` Please don't close the browser or refresh the page`,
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
                          className='fw-bold text-decoration-underline font-size-14 cursor-pointer'
                          style={{color: '#00519F'}}
                          onClick={() => {
                            OtpValues(1)
                            setOpenOtpModal(false)
                            setRequest(false)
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
                                    <GlobalButton
                                      buttonText={formatMessage({id: 'Cancel'})}
                                      buttonType={ButtonTypes.SECONDARY}
                                      onButtonClick={() => {
                                        setOpenOtpModal(false)
                                        setLoading1(false)
                                      }}
                                      isDisable={loading1}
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
        ) : (
          <Modal.Body className='mx-10'>
            <div className='d-flex flex-center '>
              <div className='text-center'>
                <div className='w-100'>
                  <img
                    src={toAbsoluteUrl('/media/logos/linkedInLogo.svg')}
                    height='40px'
                    width='100px'
                    alt='img_icon'
                    className='rounded-1 '
                  />
                  <br />
                  <div className='mt-4'>
                    <span className='font-size-14 fw-400'>
                      {formatMessage({
                        id: 'Thank you for connecting your LinkedIn account. Please add your contact number to increase your profile completeness.',
                      })}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className='w-100'>
              <div className='col-12 mt-10'>
                <Formik
                  initialValues={phoneInitialValues || {contact: contact}}
                  validationSchema={phoneSchema}
                  onSubmit={updateDetails}
                  validateOnMount
                  enableReinitialize
                >
                  {(formik) => {
                    return (
                      <Form>
                        <TextInput
                          fieldType={'text'}
                          fieldName={'contact'}
                          formik={formik}
                          placeholder={formatMessage({id: 'Contact Number'})}
                          margin='me-4'
                          label={formatMessage({id: 'Contact Number'})}
                          toolTipText={formatMessage({id: 'GLOBAL.TOOLTIP.USER.CONTACT_NUMBER'})}
                          width={12}
                          isStarRequired={false}
                        />
                        <div className='d-flex'>
                          <div className='me-3 col-12 mb-4'>
                            <button
                              className='btn d-flex align-items-center justify-content-center custom-button-property w-100 linkedin-login'
                              disabled={!formik.isValid || formik.isSubmitting}
                            >
                              {isContactButtonLoading ? (
                                <span className={`indicator-label font-size-13 p-0 opacity-50`}>
                                  {formatMessage({id: 'Please wait...'})}
                                  <span className='spinner-border spinner-border-sm align-middle ms-2'></span>
                                </span>
                              ) : (
                                <span>
                                  {formatMessage({id: 'Save'})}
                                  {formik.isValid}
                                </span>
                              )}
                            </button>
                          </div>
                        </div>
                      </Form>
                    )
                  }}
                </Formik>
              </div>
            </div>
          </Modal.Body>
        )}
      </Modal>
    </>
  )
}
