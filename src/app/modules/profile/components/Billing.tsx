/* eslint-disable jsx-a11y/anchor-is-valid */
import {useEffect, useRef, useState} from 'react'
import {useIntl} from 'react-intl'
import {BasicButton} from '../../widgets/components/UI/BasicButton'
import {useAuth} from '../../auth'
import {CardElement, useStripe, useElements} from '@stripe/react-stripe-js'
import {AddCardModal} from '../../onboarding/views/AddCardModal'
import {useNavigate} from 'react-router'
import {Link, useSearchParams} from 'react-router-dom'
import {toast} from 'react-toastify'
import {cancelSubscription} from '../core/_requests'
import useGetBillingData from '../../../hooks/useGetBillingData'
import {cardDetails} from '../../onboarding/core/_requests'
import {Status} from '../../../core/_constants'
import {BillingSummaryModal} from '../../onboarding/components/BillingSummaryModal'
import {PlanCycle} from '../../onboarding/core/_constants'

export function Billing({
  key,
  billingData,
  selected,
  onAccessBillingPortal,
}: {
  key: number
  billingData: any
  selected: string
  onAccessBillingPortal: any
}) {
  const {formatMessage} = useIntl()
  const [loading, setLoading] = useState<boolean>(false)
  const [expiryDateMonth, setExpiryDateMonth] = useState<string>('')
  const [expiryDateYear, setExpiryDateYear] = useState<string>('')
  const {setShowBillingModal, paymentModal, setPaymentModal, priceId} = useAuth()
  const {getBillingDetailsAPI} = useGetBillingData()
  const {setBillingData, setShowBillingSummary, cardDigits, setCardDigits} = useAuth()
  const [modal, setModal] = useState(false)

  async function onCancelSubscription() {
    setLoading(true)
    try {
      const {
        data: {success, data},
      } = await cancelSubscription()
      if (success) {
        toast.success(data)
        getBillingDetails()
      }
    } catch (error) {
      toast.error(error as string)
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  const getBillingDetails = async () => {
    try {
      const result = await getBillingDetailsAPI()
      setBillingData(result?.billingDetails)
    } catch (error) {
      console.log(error)
    }
  }

  function getFutureDate(): number {
    const currentDate = new Date()

    if (billingData?.planCycle === PlanCycle.MONTHLY) {
      currentDate.setDate(currentDate.getDate() + 30)
    } else if (billingData?.planCycle === PlanCycle.QUARTERLY) {
      currentDate.setDate(currentDate.getDate() + 90)
    } else {
      currentDate.setDate(currentDate.getDate() + 365)
    }

    // Extract year, month, and day
    const futureYear = currentDate.getFullYear()
    const futureMonth = currentDate.getMonth()
    const futureDay = currentDate.getDate()

    // Return a new Date object with the future date only
    return new Date(futureYear, futureMonth, futureDay).getTime() / 1000
  }

  const getCardDetails = async () => {
    try {
      const {
        data: {data, success},
      } = await cardDetails()
      if (success) {
        setCardDigits(data?.card?.last4)
        setExpiryDateMonth(data?.card?.exp_month)
        setExpiryDateYear(data?.card?.exp_year)
      }
    } catch (err: any) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getCardDetails()
  }, [])
  console.log(billingData?.status, 'status')

  return (
    <>
      {billingData && Object.keys(billingData).length !== 0 && (
        <div className='card card-custom mx-1 rounded-1 mt-0 row'>
          <div className='card-body'>
            <h4 className='card-label fs-5'>{formatMessage({id: 'Billing'})}</h4>
            <div className='d-flex flex-row justify-content-between'>
              <div className='col-md-6 row bg-gray-100 mx-0 gap-3 padding-16px'>
                <div className='d-flex border-bottom border-secondary border-2 p-0 dark-border'>
                  <p className='col-6 mb-0 pb-3 text-gray-700 font-size-13'>
                    {formatMessage({id: 'Current Plan'})}
                  </p>
                  <div className='col-6'>
                    <p className='mb-0 font-size-13'>
                      {billingData?.productName}
                      <div className='mx-2 badge badge-pill badge-success'>
                        {`${
                          billingData?.status === 'trialing'
                            ? 'In Trail'
                            : billingData?.status?.replace('_', ' ').charAt(0).toUpperCase() +
                              billingData?.status?.replace('_', ' ').slice(1)
                        }`}
                      </div>
                      {billingData?.status === 'trialing' && (
                        <div className='fw-bold font-size-14 text-black'>
                          <Link
                            to=''
                            onClick={() => setShowBillingSummary(true)}
                            className='link-primary'
                          >
                            {formatMessage({id: 'Pay Now'})}
                          </Link>
                        </div>
                      )}
                    </p>
                  </div>
                </div>
                <div className='d-flex border-bottom border-secondary border-2 p-0 dark-border'>
                  <p className='col-6 mb-0 pb-3 text-gray-700 font-size-13'>
                    {formatMessage({id: 'Amount'})}
                  </p>
                  <p className='col-6 mb-0 font-size-13'>
                    {billingData?.currency === 'inr' ? ' ₹' : ' $'}
                    {billingData?.plan?.amount_decimal > 0
                      ? (billingData?.plan?.amount_decimal / 100)?.toFixed(2)
                      : billingData?.plan?.amount_decimal?.toFixed(2)}
                  </p>
                </div>
                <div className='d-flex border-bottom border-secondary border-2 p-0 dark-border'>
                  <p className='col-6 mb-0 pb-3 text-gray-700 font-size-13'>
                    {' '}
                    {formatMessage({id: 'Next Billing Amount'})}
                  </p>
                  <p className='col-6 mb-0 font-size-13'>
                    {billingData?.currency === 'inr' ? ' ₹' : ' $'}
                    {billingData?.plan?.amount_decimal > 0
                      ? (billingData?.plan?.amount_decimal / 100)?.toFixed(2)
                      : billingData?.plan?.amount_decimal?.toFixed(2)}
                  </p>
                </div>
                <div className='d-flex border-bottom border-secondary border-2 p-0 dark-border'>
                  <p className='col-6 mb-0 pb-3 text-gray-700 font-size-13'>
                    {' '}
                    {formatMessage({id: ' Billing Cycle'})}
                  </p>

                  <p className='col-6 mb-0 font-size-13'>
                    {billingData?.planCycle &&
                      billingData.planCycle.charAt(0).toUpperCase() +
                        billingData.planCycle.slice(1) +
                        'ly'}
                  </p>
                </div>
                <div className='d-flex border-bottom border-secondary border-2 p-0 dark-border'>
                  <p className='col-6 mb-0 pb-3 text-gray-700 font-size-13'>
                    {' '}
                    {formatMessage({id: 'Next Billing Date'})}
                  </p>

                  <p className='col-6 mb-0 font-size-13'>
                    {isNaN(billingData?.current_period_start)
                      ? '-'
                      : new Date(billingData?.current_period_end * 1000).toDateString()}
                  </p>
                </div>
              </div>
              {billingData?.status !== 'canceled' && cardDigits ? (
                <div className='col-md-5 d-flex flex-column align-items-center justify-content-center'>
                  <div className='row bg-gray-100 mx-0 gap-3 padding-16px h-100 mb-5'>
                    <div className='d-flex border-bottom border-secondary border-2 p-0 dark-border h-25px'>
                      <p className='col-6 mb-0 text-gray-700 font-size-13'>
                        {formatMessage({id: 'Card Number'})}
                      </p>
                      <p className='col-6 mb-0 font-size-13'>
                        <span className='me-3'>****</span>
                        <span className='me-3'>****</span>
                        <span className='me-3'>****</span>
                        <span className='me-3'>{cardDigits}</span>
                      </p>
                    </div>
                    <div className='d-flex border-bottom border-secondary border-2 p-0 dark-border h-25px'>
                      <p className='col-6 mb-0 text-gray-700 font-size-13'>
                        {formatMessage({id: 'Expiry Date'})}
                      </p>
                      <p className='col-6 mb-0 font-size-13'>
                        {`${expiryDateMonth} / ${expiryDateYear}`}
                      </p>
                    </div>
                  </div>
                  <div className='mt-5'>
                    <BasicButton
                      buttonText={formatMessage({id: 'Change Payment Method'})}
                      height='44px'
                      color='#4776E6'
                      textColor='white'
                      padding='12px 24px'
                      onClick={() => setPaymentModal(true)}
                      btnColor='btn_bg_color'
                    />
                  </div>
                </div>
              ) : null}
            </div>

            <h6 className='my-4 font-size-13'>
              {formatMessage({
                id: 'You can manage your subscription, payment method, and download invoices from your billing portal.',
              })}
            </h6>
            <div className='d-flex mt-5 gap-3 flex-wrap'>
              <BasicButton
                buttonText={
                  billingData?.status === Status.CANCELED
                    ? formatMessage({id: 'Activate Subscription'})
                    : formatMessage({id: 'Update Subscription'})
                }
                height='44px'
                color='#4776E6'
                textColor='white'
                padding='12px 24px'
                onClick={() => {
                  setShowBillingModal(true)
                }}
                btnColor='btn_bg_color'
              />
              {!(billingData?.status === Status.CANCELED) && (
                <>
                  <BasicButton
                    buttonText={formatMessage({id: 'Cancel Subscription'})}
                    height='44px'
                    color='#4776E6'
                    textColor='white'
                    padding='12px 24px'
                    onClick={onCancelSubscription}
                    btnColor='btn_bg_color'
                    loading={loading}
                  />
                </>
              )}
            </div>
          </div>
        </div>
      )}
      <BillingSummaryModal
        currentPeriodStart={billingData?.current_period_start}
        currentPeriodEnd={
          billingData?.status === 'trialing' ? getFutureDate() : billingData?.current_period_end
        }
        amount={billingData?.plan?.amount}
        currency={billingData?.currency}
        taxRate={
          billingData?.default_tax_rates.length > 0
            ? billingData?.default_tax_rates[0].effective_percentage
            : 18
        }
      />
      <AddCardModal
        getCardDetails={getCardDetails}
        billingStatus={billingData?.status}
        currencyId={billingData?.currency}
      />
    </>
  )
}
