/* eslint-disable jsx-a11y/anchor-is-valid */
import {Dispatch, SetStateAction, useEffect, useRef, useState} from 'react'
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
import {toAbsoluteUrl} from '../../../../_metronic/helpers'
import {CancelConfirmationModal} from './CancelConfirmationModal'

export function Billing({
  key,
  billingData,
  selected,
  onAccessBillingPortal,
  runCardDetailsApi,
  setRunCardDetailsApi,
}: {
  key: number
  billingData: any
  selected: string
  onAccessBillingPortal: any
  runCardDetailsApi: boolean
  setRunCardDetailsApi: Dispatch<SetStateAction<boolean>>
}) {
  const {formatMessage} = useIntl()
  const [loading, setLoading] = useState<boolean>(false)
  const {setShowBillingModal, paymentModal, setPaymentModal, priceId} = useAuth()
  const {getBillingDetailsAPI} = useGetBillingData()
  const [showCancelModal, setShowCancelModal] = useState<boolean>(false)
  const {
    setBillingData,
    setShowBillingSummary,
    cardDigits,
    setCardDigits,
    cardBillingDetails,
    setCardBillingDetails,
    expiryDateYear,
    setExpiryDateYear,
    expiryDateMonth,
    setExpiryDateMonth,
    cardBrand,
    setCardBrand,
  } = useAuth()
  const [modal, setModal] = useState(false)

  async function onCancelSubscription() {
    let action
    if (billingData?.status === Status.ACTIVE && billingData?.cancel_at_period_end) {
      action = 'revoke'
    } else if (billingData?.status === Status.TRIAL && billingData?.cancel_at_period_end) {
      action = 'revoke'
    } else if (billingData?.status === Status.ACTIVE || billingData?.status === Status.TRIAL) {
      action = 'cancel'
    } else if (billingData?.status === Status.CANCELED) {
      action = 'revoke'
    }
    setLoading(true)
    try {
      const {
        data: {success, data},
      } = await cancelSubscription(action)
      if (success) {
        toast.success(data?.message)
        getBillingDetails()
      }
    } catch (error) {
      toast.error(error as string)
      console.log(error)
    } finally {
      setLoading(false)
      setShowCancelModal(false)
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
        setCardBillingDetails(data?.billing_details)
        setExpiryDateMonth(data?.card?.exp_month)
        setExpiryDateYear(data?.card?.exp_year)
        setCardBrand(data?.card?.brand)
        setRunCardDetailsApi(false)
      }
    } catch (err: any) {
      toast.error(err.message)
      setRunCardDetailsApi(false)
    } finally {
      setLoading(false)
      setRunCardDetailsApi(false)
    }
  }

  useEffect(() => {
    if (runCardDetailsApi) {
      getCardDetails()
    }
  }, [runCardDetailsApi])

  return (
    <>
      {billingData && Object.keys(billingData).length !== 0 && (
        <div className='card card-custom mx-1 rounded-1 mt-0 row'>
          <div className='card-body'>
            <h4 className='card-label fs-5'>{formatMessage({id: 'Billing'})}</h4>
            <div className='d-flex flex-row justify-content-between'>
              <div className='col-md-6 row bg-gray-100 mx-0 gap-3 padding-16px h-75 mt-5'>
                <div className='d-flex border-bottom border-secondary border-2 p-0 dark-border'>
                  <p className='col-6 mb-0 pb-3 text-gray-700 font-size-13'>
                    {formatMessage({id: 'Current Plan'})}
                  </p>
                  <div className='col-6'>
                    <p className='mb-0 font-size-13'>
                      {billingData?.productName}
                      <div className='mx-2 badge badge-pill badge-success'>
                        {billingData?.status === 'trialing' && billingData?.cancel_at_period_end
                          ? 'Cancelled'
                          : billingData?.status === 'trialing'
                          ? 'In Trial'
                          : billingData?.status === 'active' && billingData?.cancel_at_period_end
                          ? 'Cancelled'
                          : billingData?.status === 'active'
                          ? 'Active'
                          : billingData?.status === 'cancelled'
                          ? 'Cancelled'
                          : null}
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
              {!(billingData?.status === Status.TRIAL) && cardDigits ? (
                <>
                  <div className='col-md-5 d-flex flex-column'>
                    <h4 className='card-label fs-5'>{formatMessage({id: 'Payment Method'})}</h4>
                    <div>
                      <span className='payment-method me-5'>Card details</span>All transactions are
                      secure and encrypted by <span className='link-primary'>Stripe</span>
                      <img src='' />
                    </div>
                    <div className='row bg-gray-100 mx-0 gap-3 padding-16px h-25 mt-4'>
                      <div className='d-flex flex-row justify-content-between'>
                        <div className='d-flex flex-row'>
                          <div className='fw-bold card-brand link-primary me-3 text-capitalize'>
                            {cardBrand}
                          </div>
                          **** **** **** {cardDigits}
                        </div>
                        <div className='card-digits'>
                          <span className='me-2'>Expiry</span>
                          {expiryDateMonth + '/' + expiryDateYear}
                        </div>
                        <div className='fw-bold font-size-14 text-black'>
                          <Link
                            to=''
                            onClick={() => setShowBillingSummary(true)}
                            className='link-primary'
                          >
                            {formatMessage({id: 'Change Card'})}
                          </Link>
                        </div>
                      </div>
                    </div>
                    <h4 className='card-label fs-5 mt-5'>
                      {formatMessage({id: 'Billing Details'})}
                    </h4>
                    <div className='row bg-gray-100 mx-0  padding-16px h-100 mt-2'>
                      <div className='d-flex flex-row justify-content-between'>
                        <div className='fw-bold mb-2 font-size-14'>{cardBillingDetails?.name}</div>
                        <div className='fw-bold font-size-14 text-black'>
                          <Link
                            to=''
                            onClick={() => setShowBillingSummary(true)}
                            className='link-primary'
                          >
                            {formatMessage({id: 'Change Address'})}
                          </Link>
                        </div>
                      </div>

                      <div>{cardBillingDetails?.address?.line1}</div>
                      <div>{cardBillingDetails?.address?.city}</div>
                      <div>
                        {cardBillingDetails?.address?.state}{' '}
                        {cardBillingDetails?.address?.postal_code}
                      </div>
                      <div>{cardBillingDetails?.address?.country}</div>
                    </div>
                  </div>
                </>
              ) : null}
            </div>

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
                    buttonText={
                      billingData?.status === Status.ACTIVE && billingData?.cancel_at_period_end
                        ? formatMessage({id: 'Revoke Subscription'})
                        : billingData?.status === Status.TRIAL && billingData?.cancel_at_period_end
                        ? formatMessage({id: 'Revoke Subscription'})
                        : billingData?.status === Status.ACTIVE ||
                          billingData?.status === Status.TRIAL
                        ? formatMessage({id: 'Cancel Subscription'})
                        : billingData?.status === Status.CANCELED
                        ? formatMessage({id: 'Revoke Subscription'})
                        : formatMessage({id: 'Default Subscription Text'})
                    }
                    height='44px'
                    color='#4776E6'
                    textColor='white'
                    padding='12px 24px'
                    onClick={() => setShowCancelModal(true)}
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
      <CancelConfirmationModal
        showGeneralModal={showCancelModal}
        setGeneralShowModal={setShowCancelModal}
        headingMessage='Are You Sure You want to cancel your plan?'
        description='i am in the description'
        buttonText='Confirm'
        handleConfirm={onCancelSubscription}
        generalLoading={loading}
      />
    </>
  )
}
