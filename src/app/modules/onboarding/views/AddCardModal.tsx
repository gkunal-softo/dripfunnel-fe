import {formatMessage} from '@formatjs/intl'
import {AddressElement, CardElement, useElements, useStripe} from '@stripe/react-stripe-js'
import {Modal} from 'react-bootstrap'
import {BasicButton} from '../../widgets/components/UI/BasicButton'
import {useRef, useState} from 'react'
import {useIntl} from 'react-intl'
import {cardDetails, postProceedToPayment, postProceedToPaymentCard} from '../core/_requests'
import {toast} from 'react-toastify'
import {useAuth} from '../../auth'
import useGetBillingData from '../../../hooks/useGetBillingData'
import {Status} from '../../../core/_constants'
import {Link} from 'react-router-dom'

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
    expiryDateYear,
    expiryDateMonth,
    cardBrand,
    cardBillingDetails,
    selected,
    billingData,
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
      } = await postProceedToPayment(id, priceId, currencyId === 'inr' ? 'IN' : 'US')
      if (success) {
        if (billingStatus === Status.ACTIVE) {
          toast.success(client_secret)
          setPaymentModal(false)
        } else {
          const result = await stripe.confirmCardPayment(client_secret)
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

  const proceedToCardPayment = async (selected: string, priceId: string) => {
    setLoading(true)
    try {
      const {
        data: {data, success, errors},
      } = await postProceedToPaymentCard(selected, priceId)
      if (success) {
        const result = await stripe.confirmCardPayment(data?.client_secret)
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

  const getBillingDetails = async () => {
    try {
      const result = await getBillingDetailsAPI()
      setBillingData(result?.billingDetails)
    } catch (error) {
      console.log(error)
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
            <h2 className='card-label fs-5'>{formatMessage({id: 'Card Details'})}</h2>
          ) : (
            <h2 className='font-size-16'>{formatMessage({id: 'Add Card Details'})}</h2>
          )}
        </div>
      </Modal.Header>
      <Modal.Body className='py-3'>
        <>
          {cardDigits && !(billingData?.status === Status.TRIAL) ? (
            <div className=' d-flex flex-column'>
              <div>
                <span className='payment-method me-5'>Payment Method</span>All transactions are
                secure and encrypted by <span className='stripe-color'>Stripe</span>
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
                      //  onClick={}
                      className='link-primary'
                    >
                      {formatMessage({id: 'Change Card'})}
                    </Link>
                  </div>
                </div>
              </div>
              <h4 className='card-label fs-5 mt-5'>{formatMessage({id: 'Billing Details'})}</h4>
              <div className='row bg-gray-100 mx-0 padding-16px h-100 mt-2'>
                <div className='d-flex flex-row justify-content-between'>
                  <div className='fw-bold mb-2 font-size-14'>{cardBillingDetails?.name}</div>
                  <div className='fw-bold font-size-14 text-black'>
                    <Link
                      to=''
                      // onClick={() =>}
                      className='link-primary'
                    >
                      {formatMessage({id: 'Change Address'})}
                    </Link>
                  </div>
                </div>
                <div>{cardBillingDetails?.address?.line1}</div>
                <div>{cardBillingDetails?.address?.city}</div>
                <div>
                  {cardBillingDetails?.address?.state} {cardBillingDetails?.address?.postal_code}
                </div>
                <div>{cardBillingDetails?.address?.country}</div>
              </div>
            </div>
          ) : (
            <>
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
              <AddressElement
                options={{mode: 'billing'}}
                onChange={(event) => {
                  console.log(event.complete)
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
          <BasicButton
            buttonText={formatMessage({id: 'Pay Now'})}
            height='44px'
            color='#4776E6'
            textColor='white'
            padding='12px 12px'
            disabled={cardDigits ? false : !isCardAddressFilled || !isCardFilled}
            onClick={() => {
              if (cardDigits && billingData?.status === Status.ACTIVE) {
                proceedToCardPayment(selected, priceId)
              } else {
                getStripeToken()
              }
            }}
            btnColor='btn_bg_color'
            loading={loading}
            minWidth={90}
          />
        </div>
      </Modal.Footer>
    </Modal>
  )
}
