/* eslint-disable jsx-a11y/anchor-is-valid */
import {useState} from 'react'
import * as Yup from 'yup'
import {Link, useLocation} from 'react-router-dom'
import {Form, Formik} from 'formik'
import {login, resendVerification} from '../core/_requests'
import {useAuth} from '../core/Auth'
import SocialLoginButtons from '../components/SocialLoginButtons'
import TextInput from '../../widgets/components/Input/TextInput'
import {useIntl} from 'react-intl'
import {CustomButton} from '../../widgets/components/UI/CustomButton'
import {useNavigate} from 'react-router-dom'
import {CustomToast} from '../../widgets/components/UI/CustomToast'
import {FormikProps} from '../core/_models'
import {Toaster} from '../../widgets/components/General/Toaster'
import {Modal} from 'react-bootstrap'
import {toast} from 'react-toastify'

/*
  Formik+YUP+Typescript:
  https://jaredpalmer.com/formik/docs/tutorial#getfieldprops
  https://medium.com/@maurice.de.beijer/yup-validation-and-typescript-and-formik-6c342578a20e
*/

export function Login() {
  const {formatMessage} = useIntl()
  const [loading, setLoading] = useState(false)
  const [emailDisabled, setEmailDisabled] = useState<boolean>(false)
  const {saveAuth, setUserToken, setNewCompany} = useAuth()
  const navigate = useNavigate()
  const [errorsArray, setErrorsArray] = useState<string[]>()
  const [showModal, setShowModal] = useState(false)
  const [emailLoading, setEmailLoading] = useState(false)
  const [mailValue, setMailValue] = useState<string>()
  const [resendEmailDisabled, setResendEmailDisabled] = useState<boolean>(false)

  const initialValues = {
    email: '',
    password: '',
  }

  const initialEmailValues = {
    email: '',
  }
  const loginSchema = Yup.object().shape({
    email: Yup.string()
      .email(formatMessage({id: 'Invalid email format'}))
      .max(50, formatMessage({id: 'Maximum 50 characters'}))
      .required(formatMessage({id: 'Email is required'})),
    password: Yup.string()
      .min(6, formatMessage({id: 'Minimum 6 characters'}))
      .max(50, formatMessage({id: 'Maximum 50 characters'}))
      .required(formatMessage({id: 'Password is required'})),
  })

  const EmailSchema = Yup.object().shape({
    email: Yup.string()
      .email(formatMessage({id: 'Invalid email format'}))
      .max(50, formatMessage({id: 'Maximum 50 characters'}))
      .required(formatMessage({id: 'Email is required'})),
  })

  const onSubmit = async (values: any, {setSubmitting}: FormikProps) => {
    setLoading(true)
    try {
      const {
        data: {data, success, errors},
      } = await login(values.email, values.password)
      if (success) {
        await saveAuth(data)
        setUserToken(data.token)
        if (!data.chargebeePlanPresent) {
          setNewCompany(false)
        }
        navigate('/')
      } else {
        if (errors[0].toString() === 'User is not verified yet') {
          setShowModal(true)
        }
        setErrorsArray(errors)
        await saveAuth(undefined)
      }
    } catch (error) {
      console.log(error)
    } finally {
      setSubmitting(false)
      setLoading(false)
    }
  }

  const handleOnSubmit = async (values: {email: string}) => {
    setEmailLoading(true)
    try {
      const {
        data: {success, errors},
      } = await resendVerification(values)
      if (success) {
        toast.success(formatMessage({id: 'Please check your email for verification link'}))
        setEmailLoading(false)
        setShowModal(false)
      } else {
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (error) {
      console.log(error)
      setEmailLoading(false)
    } finally {
      setEmailLoading(false)
    }
  }

  const {state} = useLocation() as any

  return (
    <>
      <Toaster />
      <Formik
        validationSchema={loginSchema}
        initialValues={initialValues}
        onSubmit={onSubmit}
        validateOnMount
      >
        {(formik) => {
          if (state) {
            initialValues.email = state.email
            setEmailDisabled(true)
          }
          setMailValue(formik?.values?.email)
          return (
            <>
              <Form className='form w-100 px-3' id='kt_login_signin_form'>
                {/* begin::Heading */}
                <div className='text-center mb-10'>
                  <h1 className='text-dark fw-bolder mb-3'>
                    {formatMessage({id: 'Sign In to DripFunnel'})}
                  </h1>
                  <div className='text-gray-500 text-center fw-bold fs-4'>
                    {formatMessage({id: 'New Here?'})}{' '}
                    <Link to='/auth/registration/' className='link-primary fw-bold fs-4'>
                      {formatMessage({id: 'Create an Account'})}
                    </Link>
                  </div>
                </div>
                {/* begin::Heading */}

                {errorsArray?.map((error: string) => <CustomToast status={error} />)}

                {/* begin::Form group */}
                <TextInput
                  isDisabled={emailDisabled}
                  fieldName={'email'}
                  formik={formik}
                  fieldType={'text'}
                  placeholder={''}
                  label={formatMessage({id: 'Email'})}
                  toolTipText={formatMessage({id: 'GLOBAL.TOOLTIP.LOGIN.EMAIL'})}
                  isStarRequired={true}
                />
                {/* end::Form group */}

                {/* begin::Form group */}
                <TextInput
                  fieldName={'password'}
                  formik={formik}
                  fieldType={'text'}
                  isPassword={true}
                  placeholder={''}
                  isForgetPassword={true}
                  label={formatMessage({id: 'Password'})}
                  toolTipText={formatMessage({id: 'GLOBAL.TOOLTIP.LOGIN.PASSWORD'})}
                  isStarRequired={true}
                />
                {/* end::Form group */}

                {/* begin::Wrapper */}

                {/* end::Wrapper */}

                {/* begin::Action */}
                <CustomButton
                  isSubmitting={formik.isSubmitting}
                  isValid={formik.isValid}
                  buttonText={formatMessage({id: 'Continue'})}
                  loading={loading}
                  height={54}
                />
                {/* end::Action */}

                {/* begin::Login options */}
                <div className=' mb-9'>
                  {/* begin::Separator */}
                  <div className='separator separator-content my-14'>
                    <span className='  fw-semibold fs-6 text-uppercase'>
                      {formatMessage({id: 'Or'})}
                    </span>
                  </div>
                  {/* end::Separator */}
                </div>
                {/* end::Login options */}
              </Form>
              <SocialLoginButtons />
            </>
          )
        }}
      </Formik>
      <Modal
        show={showModal}
        onHide={() => {
          setShowModal(false)
        }}
        aria-labelledby='contained-modal-title-vcenter'
        centered
      >
        <Modal.Header closeButton>
          <div className='mb-n5'>
            <h2>{formatMessage({id: 'Account not verified'})}</h2>
            <p className='mt-2'>
              {formatMessage({
                id: 'Your account is not yet verified. Please check your email for the verification link. If you have not received it yet, we can resend it to you.',
              })}
            </p>
          </div>
        </Modal.Header>
        <Formik
          initialValues={initialEmailValues}
          validationSchema={EmailSchema}
          onSubmit={handleOnSubmit}
        >
          {(formik) => {
            if (mailValue) {
              initialEmailValues.email = mailValue
              setResendEmailDisabled(true)
            }
            return (
              <Form>
                <Modal.Body>
                  <div>
                    <TextInput
                      isDisabled={resendEmailDisabled}
                      fieldName={'email'}
                      formik={formik}
                      fieldType={'text'}
                      placeholder={formatMessage({id: 'Enter Email'})}
                      label={formatMessage({id: 'Email'})}
                      toolTipText={formatMessage({id: 'GLOBAL.TOOLTIP.LOGIN.EMAIL'})}
                      isStarRequired={true}
                    />
                  </div>
                </Modal.Body>
                <Modal.Footer className='p-0'>
                  <button
                    type='button'
                    className='btn btn-light font-size-13 font-weight-400'
                    onClick={() => {
                      setShowModal(false)
                      setLoading(false)
                    }}
                  >
                    {formatMessage({id: 'Cancel'})}
                  </button>
                  <CustomButton
                    isSubmitting={formik.isSubmitting}
                    isValid={formik.isValid}
                    buttonText={formatMessage({id: 'Resend email'})}
                    loading={emailLoading}
                    widthLoading={2}
                    width={2}
                    margin={'me-5 mt-5'}
                  />
                </Modal.Footer>
              </Form>
            )
          }}
        </Formik>
      </Modal>
    </>
  )
}
