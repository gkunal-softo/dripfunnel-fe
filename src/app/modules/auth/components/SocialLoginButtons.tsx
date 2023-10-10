import React, {useEffect, useState} from 'react'
import {toAbsoluteUrl} from '../../../../_metronic/helpers'
import {useLinkedIn} from 'react-linkedin-login-oauth2'
import {useGoogleLogin} from '@react-oauth/google'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'
import {useAuth} from '../core/Auth'
import {useIntl} from 'react-intl'
import {useUtmValidator} from '../../../hooks/useUtmValidator'
import {useFetchCountryAndTimeZone} from '../../../hooks/useFetchCountryAndTimeZone'

const SocialLoginButtons = ({localStorageReferral}: {localStorageReferral?: string}) => {
  const {handleUtmEvents, utmValues} = useUtmValidator()
  const navigate = useNavigate()
  const {saveAuth, setUserToken, setNewTeam} = useAuth()
  const {formatMessage} = useIntl()
  const [loading, setLoading] = useState(false)
  const [loading1, setLoading1] = useState(false)
  const [, setErrorsArray] = useState<string[]>()
  const {fetchCountryAndTimeZone} = useFetchCountryAndTimeZone()

  useEffect(() => {
    handleUtmEvents()
  }, [])

  const googleLogin = useGoogleLogin({
    onSuccess: async (response) => {
      const locationData = await fetchCountryAndTimeZone()
      setLoading1(true)
      if (locationData) {
        const {
          data: {data: googleData, errors, success},
        } = await axios.post(`${process.env.REACT_APP_BASE_API_URL}/auth/social-signin`, {
          type: 'GOOGLE',
          token: response.access_token,
          referral: localStorageReferral,
          ...utmValues,
          locale: 'en_US',
          dateFormat: 'MMM DD, YYYY',
          timeFormat: 'hh:mm:ss a',
          timeZone: locationData?.timeZone,
          countryId: locationData?.countryId,
        })

        if (success) {
          setLoading(false)
          await saveAuth(googleData)
          setUserToken(googleData.token)
          if (!googleData.chargebeePlanPresent) {
            setNewTeam(false)
          }
          navigate('/')
        } else {
          setLoading(false)
          setErrorsArray(errors)
          await saveAuth(undefined)
        }
      }
    },
  })

  const {linkedInLogin} = useLinkedIn({
    clientId: process.env.REACT_APP_LINKEDIN_CLIENT_ID as string,
    redirectUri: `${window.location.origin}/auth/linkedin`,
    scope: 'openid email profile',
    onSuccess: async (code) => {
      const locationData = await fetchCountryAndTimeZone()
      setLoading(true)
      if (locationData) {
        const {
          data: {data: linkedinData, errors, success},
        } = await axios.post(`${process.env.REACT_APP_BASE_API_URL}/auth/social-signin`, {
          type: 'LINKEDIN',
          token: code,
          referral: localStorageReferral,
          ...utmValues,
          locale: 'en_US',
          dateFormat: 'MMM DD, YYYY',
          timeFormat: 'hh:mm:ss a',
          timeZone: locationData?.timeZone,
          countryId: locationData?.countryId,
        })
        if (success) {
          setLoading(false)
          await saveAuth(linkedinData)
          setUserToken(linkedinData.token)
          if (!linkedinData.chargebeePlanPresent) {
            setNewTeam(false)
          }
          navigate('/')
        } else {
          setLoading(false)
          setErrorsArray(errors)
          await saveAuth(undefined)
        }
      }
    },

    onError: (error) => {
      console.log(error.errorMessage)
    },
  })
  return (
    <>
      {/* begin::Col */}
      <div className='col-12'>
        <button
          type='button'
          onClick={() => googleLogin()}
          className='btn btn-flex btn-light-primary flex-center text-nowrap py-3 px-5 w-100 h-54px'
        >
          <img
            alt='Logo'
            src={toAbsoluteUrl('/media/svg/brand-logos/google-icon.svg')}
            className='h-15px google-signin-button me-3'
          />
          {!loading1 && (
            <span className='indicator-label'>{formatMessage({id: 'Continue with Google'})}</span>
          )}
          {loading1 && (
            <span className='indicator-progress' style={{display: 'block'}}>
              {formatMessage({id: 'Please wait...'})}
              <span className='spinner-border spinner-border-sm align-middle ms-2'></span>
            </span>
          )}
        </button>
      </div>
      {/* end::Col */}

      {/* begin::Col */}
      <div className='col-12 '>
        {/* begin::Google link */}
        <button
          type='button'
          onClick={linkedInLogin}
          className='btn btn-linkedin py-3 px-5 w-100 mt-4 mb-10 mb-md-5  h-md-54px'
        >
          <img
            alt='Logo'
            src={toAbsoluteUrl('/media/svg/brand-logos/linkedin-2.svg')}
            className='theme-light-show h-20px me-3'
          />
          <img
            alt='Logo'
            src={toAbsoluteUrl('/media/svg/brand-logos/linkedin-2.svg')}
            className='theme-dark-show h-15px me-3'
          />
          {!loading && (
            <span className='indicator-label'>{formatMessage({id: 'Continue with LinkedIn'})}</span>
          )}
          {loading && (
            <span className='indicator-progress' style={{display: 'block'}}>
              {formatMessage({id: 'Please wait...'})}
              <span className='spinner-border spinner-border-sm align-middle ms-2'></span>
            </span>
          )}
        </button>
        {/* end::Google link */}
      </div>
      {/* end::Col */}
    </>
  )
}

export default SocialLoginButtons
