import React, {useEffect, useState} from 'react'
import {useIntl} from 'react-intl'
import {BasicButton} from '../../widgets/components/UI/BasicButton'
import {getLocation, getPlans} from '../core/_requests'
import {useNavigate} from 'react-router'
import {useAuth} from '../../auth'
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
      const chargebeePlanId = `${selected}-${currencyBill}-${currentState}`
      const {
        data: {success, errors},
      } = await updateBillingAccess(chargebeePlanId)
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

  return (
    <div className='company-container'>
      <div className='border border-2 rounded-3 me-10 my-10 p-5'>
        <div className='d-flex align-items-center mb-2'>
          <h2 className='font-size-16 m-0'>{selected}</h2>
          <p className='btn btn-sm btn-light-success fw-semibold m-0 ms-4 font-size-13 py-1 px-3'>
            {formatMessage({id: 'Selected Plan'})}
          </p>
        </div>
        <div className='d-md-flex justify-content-md-between align-items-md-baseline flex-wrap'>
          <div>
            <span className='d-flex align-items-center gap-2'>
              <span className='bullet bullet-dot'></span>
              <p className='m-0 text-muted font-size-13'>
                {formatMessage({id: '30 Days Free trail'})}
              </p>
            </span>
            <span className='d-flex align-items-center gap-2'>
              <span className='bullet bullet-dot'></span>
              <p className='m-0 text-muted font-size-13'>
                {' '}
                {formatMessage({id: 'No Credit Card Required'})}
              </p>
            </span>
          </div>
          <div className='d-flex'>
            <span className='fw-bolder font-size-14 mt-1'>
              {currencyBill === 'INR' ? '₹' : '$'}
            </span>
            <p className='fw-bolder font-size-20 m-0'>
              {price}/{currentState}
            </p>
          </div>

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
      </div>
      <div className='mt-md-15 d-flex justify-content-end me-10 my-10'>
        <button
          className='btn btn_bg_color text-white'
          onClick={() => {
            setNewTeam(undefined)
            navigate('/campaigns')
            if (!billingData) {
              onUpgradePlan()
            } else {
              navigate('/campaigns')
            }
          }}
        >
          {formatMessage({id: 'Next'})}
        </button>
      </div>
    </div>
  )
}
