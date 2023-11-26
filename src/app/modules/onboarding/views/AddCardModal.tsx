import {useStripe, useElements, PaymentElement, Elements} from '@stripe/react-stripe-js'
import {loadStripe} from '@stripe/stripe-js'
import {useState} from 'react'

const CheckoutForm = () => {
  const stripe = useStripe()
  const elements = useElements()

  const [errorMessage, setErrorMessage] = useState<any>(null)

  const handleSubmit = async (event: any) => {
    event.preventDefault()

    if (elements == null || !stripe) {
      return
    }

    // Trigger form validation and wallet collection
    const {error: submitError} = await elements.submit()
    if (submitError) {
      // Show error to your customer
      setErrorMessage(submitError.message)
      return
    }

    
    

    const {error} = await stripe.confirmPayment({
      //`Elements` instance that was used to create the Payment Element
      elements,
      clientSecret: 'pi_3OGjXZSHrVcy9Gyq02KldwDp_secret_KpH9j46BbfuON2nzu8RYXpY1I',
      confirmParams: {
        return_url: 'https://example.com/order/123/complete',
      },
    })

    if (error) {
      // This point will only be reached if there is an immediate error when
      // confirming the payment. Show error to your customer (for example, payment
      // details incomplete)
      setErrorMessage(error.message)
    } else {
      // Your customer will be redirected to your `return_url`. For some payment
      // methods like iDEAL, your customer will be redirected to an intermediate
      // site first to authorize the payment, then redirected to the `return_url`.
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <PaymentElement />
      <button type='submit' disabled={!stripe || !elements}>
        Pay
      </button>
      {/* Show error message to your customers */}
      {errorMessage && <div>{errorMessage}</div>}
    </form>
  )
}

export const AddCardModal = (props: any) => {

  const stripe = useStripe()
  return (
    <Elements
      stripe={stripe}
      options={{clientSecret: 'pi_3OGjXZSHrVcy9Gyq02KldwDp_secret_KpH9j46BbfuON2nzu8RYXpY1I'}}
    >
      <CheckoutForm />
    </Elements>
  )
}
