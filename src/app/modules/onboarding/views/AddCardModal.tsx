import {formatMessage} from '@formatjs/intl'
import {AddressElement, CardElement, useElements, useStripe} from '@stripe/react-stripe-js'
import {Modal} from 'react-bootstrap'
import {BasicButton} from '../../widgets/components/UI/BasicButton'
import {useRef, useState} from 'react'
import {useIntl} from 'react-intl'

export const AddCardModal = ({modalShow, setModalShow}: any) => {
  const stripe: any = useStripe()
  const elements: any = useElements()
  const sourceToken = useRef<any>(null)
  const [isCardAddressFilled, setIsCardAddressFilled] = useState(false)
  const [isCardFilled, setIsCardFilled] = useState(false)
  const [cardAddress, setCardAddress] = useState<any>()
  const {formatMessage} = useIntl()

  const getStripeToken = async () => {
    if (!stripe && !elements) {
      return
    }

    const {token, error} = await stripe.createToken(elements.getElement(CardElement), {
      name: cardAddress.name,
      address_line1: cardAddress.address.line1,
      address_line2: cardAddress.address.line2,
      address_city: cardAddress.address.city,
      address_state: cardAddress.address.state,
      address_country: cardAddress.address.country,
      address_zip: cardAddress.address.postal_code,
    })
    console.log(token)

    setModalShow(false)

    if (error) {
      return error.message
    } else {
      sourceToken.current = token.id
      console.log('Token ID:', token.id) // Log the token ID
      return null
    }
  }
  return (
    <Modal
      show={modalShow}
      onHide={() => setModalShow(false)}
      aria-labelledby='contained-modal-title-vcenter'
      centered
      className='px-3'
    >
      <Modal.Header closeButton>
        <div className=' d-flex fw-bold'>
          <h2 className='font-size-16'>Add Card Details</h2>
        </div>
      </Modal.Header>
      <Modal.Body className='py-3 ='>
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
      </Modal.Body>
      <Modal.Footer>
        <div>
          <BasicButton
            buttonText={formatMessage({id: 'Add Card Details'})}
            height='44px'
            color='#4776E6'
            textColor='white'
            padding='12px 24px'
            disabled={!isCardAddressFilled || !isCardFilled}
            onClick={getStripeToken}
            btnColor='btn_bg_color'
          />
        </div>
      </Modal.Footer>
    </Modal>
  )
}
