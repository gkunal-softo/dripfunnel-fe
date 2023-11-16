import {Modal} from 'react-bootstrap'
import {BasicButton} from '../../widgets/components/UI/BasicButton'
import {useIntl} from 'react-intl'
import {useAuth} from '../../auth'
import {Dispatch, SetStateAction, useState} from 'react'
import {Status} from '../../../core/_constants'
import {handleDownGradeApi} from '../core/_requests'
import {toast} from 'react-toastify'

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
  const [loading, setLoading] = useState<boolean>(false)
  const {
    setPaymentModal,
    setShowBillingSummary,
    showBillingSummary,
    billingData,
    selected,
    priceId,
    setBillingClick,
  } = useAuth()
  const {formatMessage} = useIntl()

  const handleDowngrade = async (
    selected: string,
    priceId: string,
    currencyId: string,
    downgrade: boolean
  ) => {
    setLoading(true)
    try {
      const {
        data: {data, success},
      } = await handleDownGradeApi(selected, priceId, currencyId === 'inr' ? 'IN' : 'US', downgrade)
      if (success) {
        toast.success(data)
      }
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
      setShowBillingSummary(false)
    }
  }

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
          <h2 className='font-size-16'>{formatMessage({id: 'Billing Summary'})}</h2>
        </div>
      </Modal.Header>
      <Modal.Body className='py-3'>
        {billingData?.status !== Status.CANCELED && billingData?.status !== Status.TRIAL && (
          <div className='info-card mb-3'>
            {isPlanUpgraded ? (
              <>
                <div className='fw-bold font-size-20 p-2 text-clre88'>
                  {formatMessage({id: 'Upgrading'})}
                </div>
                <div className='p-2'>
                  {formatMessage({
                    id: ' You are upgrading the plan. You will be charged immediately the amount based on the pro-rated charges. The plan will start immediately.',
                  })}
                </div>
              </>
            ) : (
              <>
                <div className='fw-bold font-size-20 p-2 text-clre88'>
                  {formatMessage({id: 'Downgrading'})}
                </div>
                <div className='px-2'>
                  {formatMessage({
                    id: 'You are downgrading the plan. You will be charged the amount after your current plan expires. The plan will start after the current plan ends.',
                  })}
                </div>
              </>
            )}
          </div>
        )}

        <div className='mb-5'>
          <span className='font-weight-600 font-size-16'>
            {formatMessage({id: 'Your Selected Plan:'})}{' '}
          </span>{' '}
          <span className='text-clre88 font-size-16'>{selected}</span>
        </div>
        <div className='d-flex justify-content-between mb-5'>
          <span className='font-size-16'>
            {billingData?.status === Status.CANCELED
              ? formatMessage({id: 'Current Billing Date'})
              : formatMessage({id: 'Next Billing Date'})}
          </span>

          <span className='font-size-16'>
            {billingData?.status === Status.CANCELED
              ? new Date().toDateString()
              : new Date(currentPeriodEnd * 1000).toDateString()}
          </span>
        </div>
        <div className='d-flex justify-content-between mb-5'>
          <span className='font-size-16'> {formatMessage({id: 'Billing Cycle'})} </span>{' '}
          <span className='font-size-16'>
            {(active + 'ly').charAt(0).toUpperCase() + (active + 'ly').slice(1)}
          </span>
        </div>
        <div className='d-flex justify-content-between mb-5'>
          <span className=' font-size-16 '>{formatMessage({id: 'SubTotal'})}</span>{' '}
          <span className='font-size-16'>
            {currency === 'inr' ? '₹' : '$'}
            {(amount / 100).toFixed(2)}
          </span>
        </div>
        <div className='d-flex justify-content-between'>
          <span className=' font-size-16 '> {formatMessage({id: 'Tax'})}</span>{' '}
          <span className='font-size-16'>
            {currency === 'inr' ? '₹' : '$'}
            {isPlanUpgraded
              ? taxRate / 100
              : parseFloat(((taxRate / 100) * (amount / 100)).toFixed(2))}
          </span>
        </div>
        <hr />
        <div className='d-flex justify-content-between'>
          <span className=' font-size-16 '> {formatMessage({id: 'Total'})}</span>{' '}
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
            buttonText={
              isPlanUpgraded ||
              billingData?.status === Status.CANCELED ||
              billingData?.status === Status.TRIAL
                ? formatMessage({id: 'Proceed to Payment'})
                : formatMessage({id: 'Change Subscription'})
            }
            height='44px'
            color='#4776E6'
            textColor='white'
            loading={loading}
            onClick={() => {
              if (
                !(
                  isPlanUpgraded ||
                  billingData?.status === Status.CANCELED ||
                  billingData?.status === Status.TRIAL
                )
              ) {
                handleDowngrade(selected, priceId, billingData?.currency, true)
              } else {
                if (setIsUpgraded) {
                  setIsUpgraded(false)
                }
                setShowBillingSummary(false)
                setBillingClick('')
                setPaymentModal(true)
              }
            }}
            padding='12px 24px'
            btnColor='btn_bg_color'
          />
        </div>
      </Modal.Footer>
    </Modal>
  )
}
