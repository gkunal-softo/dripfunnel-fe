import {Dispatch, SetStateAction, useEffect, useState} from 'react'
import {Modal} from 'react-bootstrap'
import {BasicButton} from '../../widgets/components/UI/BasicButton'
import {useIntl} from 'react-intl'
import {useAuth} from '../../auth'
import {Status} from '../../../core/_constants'
import {applyCouponDiscount, handleDownGradeApi} from '../core/_requests'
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
  const [couponloading, setCouponLoading] = useState<boolean>(false)
  const [SubTotal, setSubTotal] = useState<any>()
  const [tax, setTax] = useState<any>()
  const [couponDiscount, setCouponDiscount] = useState<any>()
  const [initialSubTotal, setInitialSubTotal] = useState<any>()
  const [initialTax, setInitialTax] = useState<any>()
  const {
    setPaymentModal,
    setShowBillingSummary,
    showBillingSummary,
    billingData,
    selected,
    priceId,
    setBillingClick,
    proRatedData,
    percentoff,
    setPercentOff,
    invalidCoupon,
    setInvalidCoupon,
    couponCode,
    setCouponCode,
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
        data: {data, success, errors},
      } = await handleDownGradeApi(
        selected,
        priceId,
        currencyId === 'inr' ? 'IN' : 'US',
        downgrade,
        couponCode
      )
      if (success) {
        toast.success(data)
      } else {
        toast.error(errors)
      }
    } catch (err: any) {
      console.log(err)
    } finally {
      setLoading(false)
      setShowBillingSummary(false)
    }
  }

  const HandleCouponDiscount = async () => {
    setCouponLoading(true)
    try {
      const {
        data: {data, success, errors},
      } = await applyCouponDiscount(couponCode)
      if (success) {
        setPercentOff(data?.percent_off)
      } else {
        setInvalidCoupon(errors[0])
      }
    } catch (err) {
      console.log(err)
    } finally {
      setCouponLoading(false)
    }
  }

  useEffect(() => {
    let coupon_discount = 0
    let subtotal_after_coupon_discount = 0
    let tax_discount: number = 0
    let tax_after_coupen_discount = 0

    if (percentoff) {
      coupon_discount = parseFloat(((percentoff / 100) * initialSubTotal).toFixed(2))

      subtotal_after_coupon_discount = parseFloat(
        (((100 - percentoff) / 100) * initialSubTotal).toFixed(2)
      )

      tax_discount = parseFloat(((percentoff / 100) * initialTax).toFixed(2))

      tax_after_coupen_discount = parseFloat((((100 - percentoff) / 100) * initialTax).toFixed(2))

      setTax(tax_after_coupen_discount)
      setCouponDiscount(coupon_discount + tax_discount)
      setSubTotal(subtotal_after_coupon_discount)
    }
    setPercentOff(null)
  }, [percentoff, tax])

  useEffect(() => {
    if (proRatedData && isPlanUpgraded) {
      setSubTotal((proRatedData?.prorationSubTotal / 100).toFixed(2))
      setTax(taxRate / 100)
      setInitialSubTotal((proRatedData?.prorationSubTotal / 100).toFixed(2))
      setInitialTax(taxRate / 100)
    } else {
      setSubTotal(amount / 100)
      setTax(parseFloat(((taxRate / 100) * (amount / 100)).toFixed(2)))
      setInitialSubTotal(amount / 100)
      setInitialTax(parseFloat(((taxRate / 100) * (amount / 100)).toFixed(2)))
    }
  }, [proRatedData, amount])

  useEffect(() => {
    setPercentOff(null)
    setCouponDiscount(null)
    setInvalidCoupon('')
    if (showBillingSummary) {
      if (proRatedData && isPlanUpgraded) {
        setSubTotal((proRatedData?.prorationSubTotal / 100).toFixed(2))
        setTax(taxRate / 100)
      } else {
        setSubTotal(amount / 100)
        setTax(parseFloat(((taxRate / 100) * (amount / 100)).toFixed(2)))
      }
    }
  }, [showBillingSummary])

  return (
    <>
      {billingData || proRatedData ? (
        <Modal
          show={showBillingSummary}
          onHide={() => {
            if (setIsUpgraded) {
              setIsUpgraded(false)
            }
            if (percentoff) {
              setPercentOff(null)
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
                        id: `The existing subscription  ${billingData?.productName} - ${billingData?.planCycle} will remain active till ${new Date(
                          currentPeriodEnd * 1000
                        ).toDateString()} and the account will be switched to ${selected} - ${active} and charged afterwards`,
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
                {SubTotal}
              </span>
            </div>
            <div className='d-flex justify-content-between mb-5'>
              <span className=' font-size-16 '> {formatMessage({id: 'Tax'})}</span>{' '}
              <span className='font-size-16'>
                {currency === 'inr' ? '₹' : '$'}
                {isPlanUpgraded ? taxRate / 100 : tax}
              </span>
            </div>
            {couponDiscount && (
              <div className='d-flex justify-content-between mb-5'>
                <span className='font-size-16 '> {formatMessage({id: 'Discount'})}</span>{' '}
                <span className='font-size-16'>
                  {' '}
                  {currency === 'inr' ? '₹' : '$'}
                  {couponDiscount.toFixed(2)}
                </span>
              </div>
            )}

            <div className='d-flex justify-content-between'>
              <span className='font-size-16'>{formatMessage({id: 'Coupon Code'})}</span>
              <div>
                <input
                  className='form-check-input-coupon'
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                />

                <div className='fw-bold'>{invalidCoupon ? invalidCoupon : ''}</div>
              </div>
            </div>
            <div className='mt-2 apply-coupon-button d-flex flex-end'>
              <BasicButton
                buttonText={formatMessage({id: 'Apply'})}
                height='44px'
                padding='12px 24px'
                btnColor='btn_bg_color'
                textColor='white'
                minWidth={55}
                disabled={!couponCode}
                onClick={HandleCouponDiscount}
                loading={couponloading}
              />
            </div>
            <hr />
            <div className='d-flex justify-content-between'>
              <span className=' font-size-16 '> {formatMessage({id: 'Total'})}</span>{' '}
              <span className='font-size-16'>
                {currency === 'inr' ? '₹' : '$'}
                {isPlanUpgraded
                  ? (parseFloat(SubTotal) + taxRate / 100).toFixed(2)
                  : (parseFloat(SubTotal) + (taxRate / 100) * SubTotal).toFixed(2)}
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
      ) : null}
    </>
  )
}
