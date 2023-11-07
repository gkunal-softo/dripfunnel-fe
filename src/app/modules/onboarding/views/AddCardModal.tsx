import {formatMessage} from '@formatjs/intl'
import {AddressElement, CardElement, useElements, useStripe} from '@stripe/react-stripe-js'
import {Modal} from 'react-bootstrap'
import {BasicButton} from '../../widgets/components/UI/BasicButton'
import {useRef, useState} from 'react'
import {useIntl} from 'react-intl'
import {cardDetails, postProceedToPayment} from '../core/_requests'
import {toast} from 'react-toastify'
import {useAuth} from '../../auth'
import useGetBillingData from '../../../hooks/useGetBillingData'
import {Status} from '../../../core/_constants'

export const AddCardModal = ({getCardDetails, billingStatus, currencyId}: any) => {
  const stripe: any = useStripe()
  const elements: any = useElements()
  const sourceToken = useRef<any>(null)
  const [isCardAddressFilled, setIsCardAddressFilled] = useState(false)
  const [isCardFilled, setIsCardFilled] = useState(false)
  const [cardAddress, setCardAddress] = useState<any>()
  const {formatMessage} = useIntl()
  const {getBillingDetailsAPI} = useGetBillingData()
  const {priceId, setBillingData, paymentModal, setPaymentModal, cardDigits} = useAuth()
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
            toast.success('Payment Added Successfully')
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
          <h2 className='font-size-16'>Add Card Details</h2>
        </div>
      </Modal.Header>
      <Modal.Body className='py-3'>
        {!cardDigits && (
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
        {cardDigits && (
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
                  {/* {`${expiryDateMonth} / ${expiryDateYear}`} */}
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
        )}
      </Modal.Body>
      <Modal.Footer>
        <div>
          <BasicButton
            buttonText={formatMessage({id: 'Pay Now'})}
            height='44px'
            color='#4776E6'
            textColor='white'
            padding='12px 12px'
            disabled={!isCardAddressFilled || !isCardFilled}
            onClick={getStripeToken}
            btnColor='btn_bg_color'
            loading={loading}
            minWidth={90}
          />
        </div>
      </Modal.Footer>
    </Modal>
  )
}
