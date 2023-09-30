import React, {useEffect, useState} from 'react'
import {useIntl} from 'react-intl'
import {BasicButton} from '../../widgets/components/UI/BasicButton'
import {getLocation, getPlans} from '../core/_requests'
import {useNavigate} from 'react-router'
import {useAuth} from '../../auth'
import plant from '../../../../_metronic/assets/images/svg/onboarding/plant.svg'
import useGetBillingData from '../../../hooks/useGetBillingData'
import {plans} from '../core/_constants'
import {updateBillingAccess} from '../../profile/core/_requests'
import {toast} from 'react-toastify'

export const OnboardingPage = () => {
  const [modalShow, setModalShow] = useState(false)
  const {formatMessage} = useIntl()
  const [price, setPrice] = useState('0')
  const {getBillingDetailsAPI} = useGetBillingData()

  const [plans, setPlans] = useState<any>([])
  const [currencyCode, setCurrencyCode] = useState('INR')
  const {
    setShowBillingModal,
    setBillingData,
    billingData,
    setSelected,
    setCurrencyBill,
    setCurrentState,
    selected,
    currencyBill,
    currentState,
    setNewTeam,
    selectedPlan,
  } = useAuth()

  const navigate = useNavigate()
  useEffect(() => {
    const billPlan = localStorage.getItem('plan')
    const plan: any = billPlan?.split('-')
    if (plan) {
      if (plan[0]) {
        setSelected(plan[0])
      }
      if (plan[1]) {
        setCurrencyBill(plan[1])
      }
      if (plan[2]) {
        setCurrentState(plan[2])
      }
      if (plan[0] && plan[1] && plan[2]) {
        const data: any = plans.find((p: any) => p.title === plan[0])
        if (plan[2] === 'Monthly') {
          plan[1] === 'USD' ? setPrice(data?.priceMonthUSD) : setPrice(data?.priceMonthINR)
        } else {
          plan[1] === 'USD' ? setPrice(data?.priceAnnualUSD) : setPrice(data?.priceAnnualINR)
        }
      }
    } else {
      const getCurrencyCode = async () => {
        try {
          const {
            data: {
              currency: {code},
            },
          } = await getLocation()
          if (code === 'INR') {
            setCurrencyBill(code)
          }
        } catch (err) {
          console.log(err)
        }
      }
      getCurrencyCode()
    }
  }, [])

  useEffect(() => {
    if (billingData && Object.keys(billingData).length !== 0) {
      const plan: any = billingData && billingData?.subscription_items[0]?.item_price_id?.split('-')
      if (plan) {
        setSelected(plan[0])
        setCurrencyBill(plan[1])
        setCurrentState(plan[2])
        const price =
          billingData?.subscription_items[0].amount > 0
            ? (billingData?.subscription_items[0].amount / 100)?.toFixed(2)
            : billingData?.subscription_items[0].amount?.toFixed(2)

        setPrice(price)
      }
    }
  }, [billingData]) // eslint-disable-line react-hooks/exhaustive-deps

  const onUpgradePlan = async () => {
    try {
      const {
        data: {success, errors},
      } = await updateBillingAccess(selectedPlan[0]?.id)
      if (success) {
        toast.success(formatMessage({id: 'Successful Update Plan'}))
        const result: any = await getBillingDetailsAPI!()
        setBillingData(result)
        navigate('/campaigns')
      } else {
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      console.log(err)
    }
  }

  const getAllPlans = async () => {
    try {
      const {
        data: {data, success, errors},
      } = await getPlans(currencyCode)
      if (success) {
        setPlans(data)
      }
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    getAllPlans()
  }, [])

  const defaultPlan = plans.filter((plan: any) => plan.id === 'Business-INR-Yearly')

  return (
    <div className='d-flex justify-content-center align-items-center min-vh-100'>
      <div className='company-container container-border d-flex flex-column justify-content-end'>
        <div className='border border-2 rounded-3 me-10 my-10 p-4 border-design'>
          <div className='d-flex justify-content-between'>
            <div className='d-flex'>
              <img src={plant} className='align-self-start mt-2 me-4' alt='plant' />
              <div className='d-flex flex-column mb-2'>
                <h2 className='font-size-24 m-0 color-plan mb-2'>
                  {selectedPlan?.length === 0 ? defaultPlan[0]?.title : selectedPlan[0]?.title}
                </h2>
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
              {selectedPlan?.length === 0 ? (
                <div>
                  {defaultPlan[0]?.features?.map((feature: any, index: number) => (
                    <li className='plan-list' key={index}>
                      {feature.title}
                    </li>
                  ))}
                </div>
              ) : (
                <div>
                  {selectedPlan[0]?.features.map((feature: any, index: number) => (
                    <li className='plan-list' key={index}>
                      {feature.title}
                    </li>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        <div className='align-self-end me-5'>
          <button
            className='btn btn_bg_color text-white justify-content-end me-3'
            onClick={() => {
              setNewTeam(undefined)
              navigate('/campaigns')
              onUpgradePlan()
            }}
          >
            {formatMessage({id: 'Next'})}
          </button>
        </div>
      </div>
    </div>
  )
}
