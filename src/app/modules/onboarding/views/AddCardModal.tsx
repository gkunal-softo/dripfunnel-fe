import {formatMessage} from '@formatjs/intl'
import {CardElement, useElements, useStripe} from '@stripe/react-stripe-js'
import {Modal} from 'react-bootstrap'
import {BasicButton} from '../../widgets/components/UI/BasicButton'
import {useRef} from 'react'
import {useIntl} from 'react-intl'

export const AddCardModal = ({modalShow, setModalShow}: any) => {
  const stripe: any = useStripe()
  const elements: any = useElements()
  const sourceToken = useRef<any>(null)
  const {formatMessage} = useIntl()

  const getStripeToken = async () => {
    if (!stripe && !elements) {
      return
    }
    const {token, error} = await stripe.createToken(elements.getElement(CardElement))
    console.log(token)

    setModalShow(false)

    if (error) {
      return error.message
    } else {
      sourceToken.current = token.id
      return null
    }
  }
  return (
    <Modal
      size='xl'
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
        <CardElement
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
      </Modal.Body>
      <Modal.Footer>
        <div>
          <BasicButton
            buttonText={formatMessage({id: 'Add Card Details'})}
            height='44px'
            color='#4776E6'
            textColor='white'
            padding='12px 24px'
            onClick={getStripeToken}
            btnColor='btn_bg_color'
          />
        </div>
      </Modal.Footer>
    </Modal>
  )
}
