import {Elements, PaymentElement, useElements, useStripe} from '@stripe/react-stripe-js'
import React, {useState} from 'react'
import {BasicButton} from '../../widgets/components/UI/BasicButton'
import {useIntl} from 'react-intl'
import {Stripe} from '@stripe/stripe-js'
import {Modal} from 'react-bootstrap'
import {postProceedToPayment} from '../core/_requests'
import {useAuth} from '../../auth'

export const PaymentCheckoutElement = ({
  paymentClientSecret,
  getCardDetails,
  setRunCardDetailsApi,
}: {
  paymentClientSecret: string
  getCardDetails: () => void
  setRunCardDetailsApi: React.Dispatch<React.SetStateAction<boolean>>
}) => {
  const stripe = useStripe()
  const elements = useElements()
  const [loading, setLoading] = useState(false)
  const {formatMessage} = useIntl()

  const proceedToCardPayment = async () => {
    setLoading(true)
    console.log(paymentClientSecret)

    try {
      if (!stripe || !elements) return
      const {error: submitError} = await elements.submit()
      if (submitError) {
        console.log(submitError)

        return
      }
      setRunCardDetailsApi(true)
      const {error} = await stripe.confirmPayment({
        elements,
        clientSecret: paymentClientSecret,
        confirmParams: {
          return_url: 'http://localhost:3001/settings?tabKey=2',
        },
        redirect: 'if_required',
      })

      getCardDetails()
    } catch (err: any) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }
  return (
    <>
      <PaymentElement />
      <Modal.Footer>
        <div>
          <BasicButton
            buttonText={formatMessage({id: 'Proceed to pay'})}
            height='44px'
            color='#4776E6'
            textColor='white'
            padding='12px 12px'
            disabled={!stripe || !elements}
            onClick={() => {
              proceedToCardPayment()
            }}
            btnColor='btn_bg_color'
            loading={loading}
            minWidth={90}
          />
        </div>
      </Modal.Footer>
    </>
  )
}
