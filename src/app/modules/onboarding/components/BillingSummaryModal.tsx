import {Modal} from 'react-bootstrap'
import {BasicButton} from '../../widgets/components/UI/BasicButton'
import {useIntl} from 'react-intl'
import {useAuth} from '../../auth'
import {Dispatch, SetStateAction} from 'react'

export const BillingSummaryModal = ({
  currentPeriodStart,
  currentPeriodEnd,
  amount,
  currency,
  taxRate,
  active,
  isPlanUpgraded,
  TotalProrationAmount,
  setIsUpgraded,
}: {
  currentPeriodStart: number
  currentPeriodEnd: number
  amount: number
  currency: string
  taxRate: number
  active?: any
  isPlanUpgraded?: boolean
  TotalProrationAmount?: any
  setIsUpgraded?: Dispatch<SetStateAction<boolean>>
}) => {
  const {selected, setBillingClick} = useAuth()
  const {setPaymentModal, setShowBillingSummary, showBillingSummary, billingData} = useAuth()
  const {formatMessage} = useIntl()
  return (
    <Modal
      show={showBillingSummary}
      onHide={() => {
        if (setIsUpgraded) {
          setIsUpgraded(false)
        }
        setShowBillingSummary(false)
      }}
      aria-labelledby='contained-modal-title-vcenter'
      centered
      className='px-3'
    >
      <Modal.Header closeButton>
        <div className=' d-flex fw-bold'>
          <h2 className='font-size-16'>
            {isPlanUpgraded
              ? formatMessage({id: 'Prorated Billing Summary'})
              : formatMessage({id: 'Billing Summary'})}
          </h2>
        </div>
      </Modal.Header>
      <Modal.Body className='py-3'>
        <div className='mb-5'>
          <span className='font-weight-600 font-size-16'>{formatMessage({id: 'Your Plan:'})} </span>{' '}
          <span className='text-clre88 font-size-16'>{selected}</span>
        </div>
        <div className='d-flex justify-content-between mb-5'>
          <span className=' font-size-16 '>{formatMessage({id: 'Next Billing Date'})} </span>{' '}
          <span className='font-size-16'>{`${new Date(
            currentPeriodEnd * 1000
          ).toDateString()}`}</span>
        </div>
        <div className='d-flex justify-content-between mb-5'>
          <span className='font-size-16'> {formatMessage({id: 'Billing Cycle'})} </span>{' '}
          <span className='font-size-16'>
            {(active + 'ly').charAt(0).toUpperCase() + (active + 'ly').slice(1)}
          </span>
        </div>
        <div className='d-flex justify-content-between mb-5'>
          <span className=' font-size-16 '>
            {isPlanUpgraded
              ? formatMessage({id: 'Prorated Subtotal'})
              : formatMessage({id: 'SubTotal:'})}
          </span>{' '}
          <span className='font-size-16'>
            {currency === 'inr' ? '₹' : '$'}
            {(amount / 100).toFixed(2)}
          </span>
        </div>
        <div className='d-flex justify-content-between'>
          <span className=' font-size-16 '>
            {' '}
            {isPlanUpgraded
              ? formatMessage({id: 'Prorated Tax'})
              : formatMessage({id: 'Tax:'})}{' '}
          </span>{' '}
          <span className='font-size-16'>
            {currency === 'inr' ? '₹' : '$'}
            {isPlanUpgraded
              ? taxRate / 100
              : parseFloat(((taxRate / 100) * (amount / 100)).toFixed(2))}
          </span>
        </div>
        <hr />
        <div className='d-flex justify-content-between'>
          <span className=' font-size-16 '>
            {' '}
            {isPlanUpgraded
              ? formatMessage({id: 'Prorated Total'})
              : formatMessage({id: 'Total:'})}{' '}
          </span>{' '}
          <span className='font-size-16'>
            {currency === 'inr' ? '₹' : '$'}
            {isPlanUpgraded
              ? TotalProrationAmount / 100
              : (amount / 100 + (taxRate / 100) * (amount / 100)).toFixed(2)}
          </span>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <div>
          <BasicButton
            buttonText={formatMessage({id: 'Proceed to Payment'})}
            height='44px'
            color='#4776E6'
            textColor='white'
            onClick={() => {
              if (setIsUpgraded) {
                setIsUpgraded(false)
              }
              setShowBillingSummary(false)
              setBillingClick('')
              setPaymentModal(true)
            }}
            padding='12px 24px'
            btnColor='btn_bg_color'
          />
        </div>
      </Modal.Footer>
    </Modal>
  )
}
