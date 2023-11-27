import {
  useStripe,
  useElements,
  PaymentElement,
  Elements,
  CardElement,
} from '@stripe/react-stripe-js'
import {loadStripe} from '@stripe/stripe-js'
import {useEffect, useState} from 'react'
import {Modal} from 'react-bootstrap'
import {useIntl} from 'react-intl'
import {toast} from 'react-toastify'
import {Status} from '../../../core/_constants'
import useGetBillingData from '../../../hooks/useGetBillingData'
import {useAuth} from '../../auth'
import {BasicButton} from '../../widgets/components/UI/BasicButton'
import {
  changeCard,
  confirmCardChange,
  postProceedToPayment,
  postProceedToPaymentCard,
  updateCard,
} from '../core/_requests'
import {PaymentCheckoutElement} from '../components/PaymentCheckoutElement'
import {CardDetails} from '../../profile/components/CardDetails'

// const CheckoutForm = () => {
//   const stripe = useStripe()
//   const elements = useElements()

//   const [errorMessage, setErrorMessage] = useState<any>(null)

//   const handleSubmit = async (event: any) => {
//     event.preventDefault()

//     if (elements == null || !stripe) {
//       return
//     }

//     // Trigger form validation and wallet collection
//     const { error: submitError } = await elements.submit()
//     if (submitError) {
//       // Show error to your customer
//       setErrorMessage(submitError.message)
//       return
//     }

//     const { error } = await stripe.confirmPayment({
//       //`Elements` instance that was used to create the Payment Element
//       elements,
//       clientSecret: 'pi_3OGjXZSHrVcy9Gyq02KldwDp_secret_KpH9j46BbfuON2nzu8RYXpY1I',
//       confirmParams: {
//         return_url: 'https://example.com/order/123/complete',
//       },
//     })

//     if (error) {
//       // This point will only be reached if there is an immediate error when
//       // confirming the payment. Show error to your customer (for example, payment
//       // details incomplete)
//       setErrorMessage(error.message)
//     } else {
//       // Your customer will be redirected to your `return_url`. For some payment
//       // methods like iDEAL, your customer will be redirected to an intermediate
//       // site first to authorize the payment, then redirected to the `return_url`.
//     }
//   }

//   return (
//     <form onSubmit={handleSubmit}>
//       <PaymentElement />
//       <button type='submit' disabled={!stripe || !elements}>
//         Pay
//       </button>
//       {/* Show error message to your customers */}
//       {errorMessage && <div>{errorMessage}</div>}
//     </form>
//   )
// }

// export const AddCardModal = (props: any) => {

//   const stripe = useStripe()
//   return (
//     <Elements
//       stripe={stripe}
//       options={{ clientSecret: 'pi_3OGjXZSHrVcy9Gyq02KldwDp_secret_KpH9j46BbfuON2nzu8RYXpY1I' }}
//     >
//       <CheckoutForm />
//     </Elements>
//   )
// }

export const AddCardModal = ({getCardDetails, stripe, setRunCardDetailsApi}: any) => {
  const elements: any = useElements()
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

  console.log(billingClick)

  const [loading, setLoading] = useState<boolean>(false)
  const [paymentClientSecret, setPaymentClientSecret] = useState('')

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
  const handleUpdate = async (token: string) => {
    try {
      const {
        data: {success, errors, data},
      } = await changeCard(token)
      if (success) {
        const result = await stripe.confirmCardSetup(data)
        console.log(result)

        if (result.setupIntent?.status === 'succeeded') {
          const {
            data: {data: confirmMessage, success},
          } = await confirmCardChange()
          if (success) {
            setUpdateCardDetails(true)
            toast.success(confirmMessage)
          }
          setLoading(false)
          setPaymentModal(false)
          setUpdateCardDetails(true)
        } else {
          toast.error(result.setupIntent?.last_setup_error?.message)
          return
        }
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
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (paymentModal) {
      getPaymentClientSecret()
    }
  }, [paymentModal])

  const getPaymentClientSecret = async () => {
    try {
      const {
        data: {data, success, errors},
      } = await postProceedToPayment(billingData.plan.id, 'inr')
      if (success) {
        setPaymentClientSecret(data)
      }
    } catch (error) {}
  }
  const handleUpdateCard = async () => {
    setLoading(true)
    if (!stripe && !elements) {
      return
    }
    const {token, error} = await stripe.createToken(elements.getElement(CardElement))
    if (error) {
      setLoading(false)
      setPaymentModal(false)
      toast.error(error.message)
    } else {
      console.log(token)

      handleUpdate(token.id)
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
          {cardDigits ? (
            <>
              {billingData?.status !== Status.TRIAL && billingClick === 'card' ? (
                <div className='my-3  '>
                  <div className='border border-1 p-4 rounded'>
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
                  <Modal.Footer>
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
                  </Modal.Footer>
                </div>
              ) : (
                <>
                  <CardDetails />
                  <Modal.Footer>
                    <div>
                      <BasicButton
                        buttonText={formatMessage({id: 'Pay Now'})}
                        height='44px'
                        color='#4776E6'
                        textColor='white'
                        padding='12px 12px'
                        onClick={() => {
                          if (billingData?.status === Status.ACTIVE) {
                            proceedToCardPayment(selected, priceId, billingData?.currency)
                          } else if (cardDigits && billingData?.status === Status.CANCELED) {
                            proceedToCardRePayment(selected, priceId, billingData?.currency)
                          }
                        }}
                        btnColor='btn_bg_color'
                        loading={loading}
                        minWidth={90}
                      />
                    </div>
                  </Modal.Footer>
                </>
              )}
            </>
          ) : (
            <>
              {paymentClientSecret && (
                <Elements stripe={stripe} options={{clientSecret: paymentClientSecret}}>
                  <PaymentCheckoutElement
                    paymentClientSecret={paymentClientSecret}
                    getCardDetails={getCardDetails}
                    setRunCardDetailsApi={setRunCardDetailsApi}
                  />
                </Elements>
              )}
            </>
          )}
        </>
      </Modal.Body>
    </Modal>
  )
}
