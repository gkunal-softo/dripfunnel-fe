import {formatMessage} from '@formatjs/intl'
import {AddressElement, CardElement, useElements, useStripe} from '@stripe/react-stripe-js'
import {Modal} from 'react-bootstrap'
import {BasicButton} from '../../widgets/components/UI/BasicButton'
import {useRef, useState} from 'react'
import {useIntl} from 'react-intl'
import {
  cardDetails,
  postProceedToPayment,
  postProceedToPaymentCard,
  updateCard,
} from '../core/_requests'
import {toast} from 'react-toastify'
import {useAuth} from '../../auth'
import useGetBillingData from '../../../hooks/useGetBillingData'
import {Status} from '../../../core/_constants'
import {Link} from 'react-router-dom'
import {CardDetails} from '../../profile/components/CardDetails'

export const AddCardModal = ({getCardDetails, billingStatus, currencyId}: any) => {
  const stripe: any = useStripe()
  const elements: any = useElements()
  const sourceToken = useRef<any>(null)
  const [isCardAddressFilled, setIsCardAddressFilled] = useState(false)
  const [isCardFilled, setIsCardFilled] = useState(false)
  const [cardAddress, setCardAddress] = useState<any>()
  const {formatMessage} = useIntl()
  const {getBillingDetailsAPI} = useGetBillingData()
  const {
    priceId,
    setBillingData,
    paymentModal,
    setPaymentModal,
    cardDigits,
    cardBillingDetails,
    selected,
    billingData,
    billingClick,
    couponCode,
    setUpdateCardDetails,
    saveAuth,
  } = useAuth()

  const [loading, setLoading] = useState<boolean>(false)

  const getStripeToken = async () => {
    setLoading(true)
    if (!stripe && !elements) {
      return
    }
    const {token, error} = await stripe.createToken(elements.getElement(CardElement), {
      name: cardAddress.name,
      address_line1: cardAddress.address.line1,
      address_line2: cardAddress.address.line2 || '',
      address_city: cardAddress.address.city,
      address_state: cardAddress.address.state,
      address_country: cardAddress.address.country,
      address_zip: cardAddress.address.postal_code,
    })
    if (error) {
      setLoading(false)
      toast.error(error.message)
    } else {
      sourceToken.current = token.id
      proceedToPayment(token.id, priceId)
    }
  }

  const proceedToPayment = async (id: string, priceId: string) => {
    try {
      const {
        data: {data: client_secret, success, errors},
      } = await postProceedToPayment(id, priceId, currencyId === 'inr' ? 'IN' : 'US', couponCode)
      if (success) {
        if (billingStatus === Status.ACTIVE) {
          toast.success(client_secret)
          setPaymentModal(false)
        } else {
          const result = await stripe.confirmCardPayment(client_secret, {
            setup_future_usage: 'off_session',
          })
          if (result.paymentIntent.status === 'succeeded') {
            toast.success(formatMessage({id: 'Payment Added Successfully'}))
            setPaymentModal(false)
            getBillingDetails()
          }
        }
        getCardDetails()
      }
    } catch (err: any) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  const proceedToCardPayment = async (selected: string, priceId: string, currencyId: string) => {
    setLoading(true)
    try {
      const {
        data: {data, success, errors},
      } = await postProceedToPaymentCard(
        selected,
        priceId,
        currencyId === 'inr' ? 'IN' : 'US',
        couponCode
      )
      if (success) {
        const result = await stripe.confirmCardPayment(data?.client_secret, {
          setup_future_usage: 'off_session',
        })
        if (result.paymentIntent.status === 'succeeded') {
          toast.success(formatMessage({id: 'Plan Upgraded Successfully'}))
          setPaymentModal(false)
          getBillingDetails()
        }
      }
      getCardDetails()
    } catch (err: any) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  const proceedToCardRePayment = async (selected: string, priceId: string, currencyId: string) => {
    setLoading(true)
    try {
      const {
        data: {data, success, errors},
      } = await postProceedToPaymentCard(
        selected,
        priceId,
        currencyId === 'inr' ? 'IN' : 'US',
        couponCode
      )
      if (success) {
        const result = await stripe.confirmCardPayment(data?.payment_client_secret, {
          setup_future_usage: 'off_session',
        })
        if (result.paymentIntent.status === 'succeeded') {
          toast.success(formatMessage({id: 'Plan Activated Successfully'}))
          setPaymentModal(false)
          getBillingDetails()
        }
      }
      getCardDetails()
    } catch (err: any) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  const getBillingDetails = async () => {
    try {
      const result = await getBillingDetailsAPI()
      saveAuth(result)
      setBillingData(result?.billingDetails)
    } catch (error) {
      console.log(error)
    }
  }
  const handleUpdate = async (
    updateType: string,
    cardToken?: string,
    name?: string,
    address?: {
      line1: string
      line2?: string
      city: string
      country: string
      state: string
      postal_code: string
    }
  ) => {
    try {
      const apiParams: [string, ...(string | undefined)[]] =
        updateType === 'card'
          ? [updateType, cardToken]
          : [
              updateType,
              undefined,
              name,
              address?.line1,
              address?.line2,
              address?.city,
              address?.country,
              address?.state,
              address?.postal_code,
            ]
      const {
        data: {success, errors},
      } = await updateCard(...apiParams)
      if (success) {
        setLoading(false)
        setPaymentModal(false)
        setUpdateCardDetails(true)
      } else {
        setLoading(false)
        setPaymentModal(false)
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      setLoading(false)
      setPaymentModal(false)
      console.log(err)
    }
  }
  const handleUpdateAddress = () => {
    setLoading(true)
    handleUpdate(billingClick, undefined, cardAddress.name, cardAddress.address)
  }
  const handleUpdateCard = async () => {
    setLoading(true)
    if (!stripe && !elements) {
      return
    }
    const {token, error} = await stripe.createToken(elements.getElement(CardElement), {
      name: cardBillingDetails.name,
      address_line1: cardBillingDetails.address.line1,
      address_line2: cardBillingDetails.address.line2 || '',
      address_city: cardBillingDetails.address.city,
      address_state: cardBillingDetails.address.state,
      address_country: cardBillingDetails.address.country,
      address_zip: cardBillingDetails.address.postal_code,
    })
    if (error) {
      setLoading(false)
      setPaymentModal(false)
      toast.error(error.message)
    } else {
      handleUpdate(billingClick, token.id)
    }
  }
  return (
    <Modal
      show={paymentModal}
      onHide={() => setPaymentModal(false)}
      aria-labelledby='contained-modal-title-vcenter'
      centered
      className='px-3'
    >
      <Modal.Header closeButton>
        <div className=' d-flex fw-bold'>
          {cardDigits ? (
            billingClick === 'card' ? (
              <h2 className='font-size-16'>{formatMessage({id: 'Enter new card'})}</h2>
            ) : billingClick === 'address' ? (
              <h2 className='font-size-16'>{formatMessage({id: 'Update billing address'})}</h2>
            ) : (
              <h2 className='font-size-16'>{formatMessage({id: 'Your Card Details'})}</h2>
            )
          ) : (
            <h2 className='font-size-16'>{formatMessage({id: 'Payment details'})}</h2>
          )}
        </div>
      </Modal.Header>
      <Modal.Body className='py-3'>
        <>
          {cardDigits && !(billingData?.status === Status.TRIAL) ? (
            billingClick === 'card' ? (
              <div className='my-3'>
                <CardElement
                  onChange={(event) => {
                    setIsCardFilled(event.complete)
                  }}
                  options={{
                    style: {
                      base: {
                        fontSize: '16px',
                      },
                      invalid: {
                        color: '#9e2146',
                      },
                    },
                    hidePostalCode: true,
                  }}
                />
              </div>
            ) : billingClick === 'address' ? (
              <AddressElement
                options={{mode: 'billing'}}
                onChange={(event) => {
                  setIsCardAddressFilled(event.complete)
                  setCardAddress(event.value)
                }}
              />
            ) : (
              <CardDetails />
            )
          ) : (
            <>
              <h2 className='font-size-14 fw-bold mb-2'>
                {formatMessage({id: 'Enter card details'})}
              </h2>
              <div className='my-3 border border-1 p-4 rounded'>
                <CardElement
                  onChange={(event) => setIsCardFilled(event.complete)}
                  options={{
                    style: {
                      base: {
                        fontSize: '16px',
                      },
                      invalid: {
                        color: '#9e2146',
                      },
                    },
                    hidePostalCode: true,
                  }}
                />
              </div>
              <h2 className='font-size-14 mb-2 fw-bold'>
                {formatMessage({id: 'Enter billing address'})}
              </h2>
              <AddressElement
                options={{mode: 'billing'}}
                onChange={(event) => {
                  setIsCardAddressFilled(event.complete)
                  setCardAddress(event.value)
                }}
              />
            </>
          )}
        </>
      </Modal.Body>

      <Modal.Footer>
        <div>
          {billingClick === 'card' ? (
            <BasicButton
              buttonText={formatMessage({id: 'Update'})}
              height='44px'
              color='#4776E6'
              textColor='white'
              padding='12px 12px'
              disabled={!isCardFilled}
              onClick={() => {
                handleUpdateCard()
              }}
              btnColor='btn_bg_color'
              loading={loading}
              minWidth={90}
            />
          ) : billingClick === 'address' ? (
            <BasicButton
              buttonText={formatMessage({id: 'Update'})}
              height='44px'
              color='#4776E6'
              textColor='white'
              padding='12px 12px'
              disabled={!isCardAddressFilled}
              onClick={() => {
                handleUpdateAddress()
              }}
              btnColor='btn_bg_color'
              loading={loading}
              minWidth={90}
            />
          ) : (
            <BasicButton
              buttonText={
                cardDigits ? formatMessage({id: 'Pay Now'}) : formatMessage({id: 'Proceed to pay'})
              }
              height='44px'
              color='#4776E6'
              textColor='white'
              padding='12px 12px'
              disabled={cardDigits ? false : !isCardAddressFilled || !isCardFilled}
              onClick={() => {
                if (cardDigits && billingData?.status === Status.ACTIVE) {
                  proceedToCardPayment(selected, priceId, billingData?.currency)
                } else if (cardDigits && billingData?.status === Status.CANCELED) {
                  proceedToCardRePayment(selected, priceId, billingData?.currency)
                } else {
                  getStripeToken()
                }
              }}
              btnColor='btn_bg_color'
              loading={loading}
              minWidth={90}
            />
          )}
        </div>
      </Modal.Footer>
    </Modal>
  )
}
