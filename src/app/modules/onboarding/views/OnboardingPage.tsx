import React, {useEffect, useState} from 'react'
import {useIntl} from 'react-intl'
import {BasicButton} from '../../widgets/components/UI/BasicButton'
import {getPlans} from '../core/_requests'
import {useNavigate} from 'react-router'
import {useAuth} from '../../auth'
import plant from '../../../../_metronic/assets/images/svg/onboarding/plant.svg'
import useGetBillingData from '../../../hooks/useGetBillingData'
import {updateBillingAccess} from '../../profile/core/_requests'
import {toast} from 'react-toastify'
import {getLocation} from '../../auth/core/_requests'

export const OnboardingPage = () => {
  const {formatMessage} = useIntl()
  const [currencyCode, setCurrencyCode] = useState('')
  const {getBillingDetailsAPI} = useGetBillingData()
  const {
    setShowBillingModal,
    setBillingData,
    setNewTeam,
    selectedPlan,
    setUserToken,
    saveAuth,
    setSelectedPlan,
  } = useAuth()
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const onUpgradePlan = async (planId: string) => {
    setLoading(true)
    try {
      const planName = planId.split('-')[0]
      const {
        data: {success, errors},
      } = await updateBillingAccess(planName, planId)
      if (success) {
        toast.success(formatMessage({id: 'Successful Update Plan'}))
        navigate('/campaigns')
        const result: any = await getBillingDetailsAPI!()

        if (result) {
          const tokenObj = {
            token: result.token,
          }
          saveAuth(tokenObj)
          setUserToken(result.token)
          setBillingData(result.billingDetails)
          navigate('/campaigns')
        }
      } else {
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  const getAllPlans = async () => {
    try {
      const {
        data: {data, success, errors},
      } = await getPlans(currencyCode)
      if (success) {
        const defaultPlan = data.filter((plan: any) => {
          if (currencyCode === 'INR') {
            return plan.id === 'Business-INR-Yearly'
          } else if (currencyCode === 'USD') {
            return plan.id === 'Business-USD-Yearly'
          }
        })
        setSelectedPlan(defaultPlan)
      }
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    if (currencyCode) {
      getAllPlans()
    }
  }, [currencyCode])

  useEffect(() => {
    const getTimeZone = async () => {
      try {
        const {
          data: {
            data: {country: country_name},
          },
        } = await getLocation()
        if (country_name === 'India') {
          setCurrencyCode('INR')
        } else {
          setCurrencyCode('USD')
        }
      } catch (err) {
        console.log(err)
      }
    }
    getTimeZone()
  }, [])

  return (
    <div className='d-flex justify-content-center align-items-center min-vh-100'>
      <div className='company-container container-border d-flex flex-column justify-content-end'>
        <div className='border border-2 rounded-3 me-10 my-10 p-4 border-design'>
          <div className='d-flex justify-content-between'>
            <div className='d-flex'>
              <img src={plant} className='align-self-start mt-2 me-4' alt='plant' />
              <div className='d-flex flex-column mb-2'>
                <h2 className='font-size-24 m-0 color-plan mb-2'>{selectedPlan[0]?.title}</h2>
                <span className='d-flex align-items-center gap-2'>
                  <p className='m-0 text-muted font-size-10 free-color-trail'>
                    {formatMessage({id: 'Try 7 Days Free trial'})}
                  </p>
                </span>
                <div className='change-plan-button'>
                  <BasicButton
                    height='44px'
                    border='1px solid #F5F8FA'
                    color='#4776E6'
                    textColor='#FFFFFF'
                    padding='8px 20px'
                    buttonText='Change Plan'
                    minWidth={84}
                    onClick={() => setShowBillingModal(true)}
                  />
                </div>
                <span className='d-flex align-items-center gap-2'>
                  <p className='m-0 text-muted credit-button mt-2'>
                    {' '}
                    {formatMessage({id: '*No Credit Card Required'})}
                  </p>
                </span>
              </div>
            </div>

            <div className='flex-end'>
              <div>
                {selectedPlan[0]?.features?.map((feature: any, index: number) => (
                  <li className='plan-list' key={index}>
                    {feature.title}
                  </li>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className='align-self-end me-5'>
          <button
            className='btn btn_bg_color text-white justify-content-end me-3'
            disabled={loading}
            onClick={() => {
              setNewTeam(undefined)
              if (selectedPlan?.length > 0) {
                onUpgradePlan(selectedPlan[0]?.id)
              }
            }}
          >
            {loading ? (
              <span className='indicator-progress' style={{display: 'block'}}>
                {formatMessage({id: 'Please wait...'})}
                <span className='spinner-border spinner-border-sm align-middle ms-2'></span>
              </span>
            ) : (
              <span>{formatMessage({id: 'Next'})}</span>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
