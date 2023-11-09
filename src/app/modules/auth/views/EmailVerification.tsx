import {Form, Formik} from 'formik'
import {useIntl} from 'react-intl'
import TextInput from '../../widgets/components/Input/TextInput'
import {Link, useLocation} from 'react-router-dom'
import {resendVerification} from '../core/_requests'
import {toast} from 'react-toastify'
import {useEffect, useState} from 'react'
import {BasicButton} from '../../widgets/components/UI/BasicButton'

export function EmailVerification() {
  const {formatMessage} = useIntl()
  const [isLinkDisabled, setLinkDisabled] = useState(true)
  const location = useLocation()
  const {email} = location.state || ''
  const [domain, setDomain] = useState<string>()

  const initialValues = {
    email: '',
  }

  const handleResetVerification = async () => {
    try {
      const {
        data: {data, success, errors},
      } = await resendVerification(initialValues)
      if (success) {
        setLinkDisabled(true)
        toast.success(formatMessage({id: data}))
      } else {
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
      setTimeout(() => {
        setLinkDisabled(false)
      }, 30000)
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    setTimeout(() => {
      setLinkDisabled(false)
    }, 30000)
  }, [])

  useEffect(() => {
    if (email) {
      setDomain(email.split('@')[1])
    }
  }, [email])

  return (
    <>
      <Formik initialValues={initialValues} onSubmit={() => {}}>
        {(formik) => {
          if (email) {
            formik.initialValues.email = email
          }
          return (
            <>
              <Form className='form w-100 px-sm-3'>
                <div className='text-center mb-10'>
                  <h1 className='text-black fw-bolder mb-29px'>
                    {formatMessage({id: 'Email verification'})}
                  </h1>
                </div>{' '}
                <div className='mb-7 fw-bold font-size-14 text-b lack'>
                  {formatMessage({
                    id: 'To complete your account setup, please click the verification link sent to your email. Check your inbox(including spam folder) for the email.',
                  })}
                </div>
                <TextInput
                  isDisabled={true}
                  fieldName={'email'}
                  formik={formik}
                  fieldType={'text'}
                  placeholder={formatMessage({id: 'Enter Email'})}
                  label={formatMessage({id: 'Email'})}
                  toolTipText={formatMessage({id: 'GLOBAL.TOOLTIP.LOGIN.EMAIL'})}
                  isStarRequired={true}
                />
                <div className='d-flex justify-content-center my-8'>
                  {domain === 'gmail.com' && (
                    <a href={`https://outlook.live.com/mail/`}>
                      {' '}
                      <BasicButton
                        buttonText={formatMessage({id: 'Open Gmail'})}
                        height='40px'
                        border='1px solid var(--orange-color)'
                        color='var(--orange-color)'
                        textColor='white'
                        minWidth={75}
                        hoverColor='var(--orange-hover-color)'
                        img={'/media/logos/gmail.svg'}
                      />
                    </a>
                  )}
                  {domain === 'outlook.com' && (
                    <a href={`https://mail.google.com/mail/u/0/#search/from%3A%40dripfunnel.com`}>
                      {' '}
                      <BasicButton
                        buttonText={formatMessage({id: 'Open Outlook'})}
                        height='40px'
                        border='1px solid var(--orange-color)'
                        color='var(--orange-color)'
                        textColor='white'
                        minWidth={75}
                        hoverColor='var(--orange-hover-color)'
                        img={'/media/logos/outlook.svg'}
                      />
                    </a>
                  )}
                  {domain === 'live.com' && (
                    <a href={`https://mail.google.com/mail/u/0/#search/from%3A%40dripfunnel.com`}>
                      {' '}
                      <BasicButton
                        buttonText={formatMessage({id: 'Open Live'})}
                        height='40px'
                        border='1px solid var(--orange-color)'
                        color='var(--orange-color)'
                        textColor='white'
                        minWidth={75}
                        hoverColor='var(--orange-hover-color)'
                        img={'/media/logos/outlook.svg'}
                      />
                    </a>
                  )}
                  {domain === 'hotmail.com' && (
                    <a href={`https://mail.google.com/mail/u/0/#search/from%3A%40dripfunnel.com`}>
                      {' '}
                      <BasicButton
                        buttonText={formatMessage({id: 'Open Hotmail'})}
                        height='40px'
                        border='1px solid var(--orange-color)'
                        color='var(--orange-color)'
                        textColor='white'
                        minWidth={75}
                        hoverColor='var(--orange-hover-color)'
                        img={'/media/logos/outlook.svg'}
                      />
                    </a>
                  )}
                </div>
                <div className='text-center fw-bold font-size-14 text-black mb-24px'>
                  <Link
                    to=''
                    className={`link-primary ${isLinkDisabled ? 'disabled-link' : ''}`}
                    onClick={handleResetVerification}
                  >
                    {formatMessage({id: 'Resend verification link'})}
                  </Link>
                </div>
                <div className='text-center fw-bold font-size-14 text-black'>
                  <Link to='/auth/registration/' className='link-primary'>
                    {formatMessage({id: 'Back to signup'})}
                  </Link>
                </div>
              </Form>
            </>
          )
        }}
      </Formik>
    </>
  )
}
