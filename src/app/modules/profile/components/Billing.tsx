/* eslint-disable jsx-a11y/anchor-is-valid */
import { useState } from 'react'
import { useIntl } from 'react-intl'
import { BasicButton } from '../../widgets/components/UI/BasicButton'
import { useAuth } from '../../auth'

export function Billing({
  key,
  billingData,
  selected,
  onAccessBillingPortal,
}: {
  key: number
  billingData: any
  selected: string
  onAccessBillingPortal: any
}) {
  const { formatMessage } = useIntl()
  const [accessLoading, setAccessLoading] = useState(false)
  const { setShowBillingModal, setBillingPortalUrl, setShowBillingAccessModal } = useAuth()

  console.log(!!billingData);


  const onSubmitAccess = async () => {
    try {
      setAccessLoading(true)
      const urlData = await onAccessBillingPortal()
      setBillingPortalUrl(urlData)
      setShowBillingAccessModal(true)
      setAccessLoading(false)
    } catch (err) {
      setAccessLoading(false)
      console.log(err)
    }
  }

  return (
    <>
      {
        billingData && Object.keys(billingData).length !== 0 && (
          <div className='card card-custom mx-1 rounded-1 mt-0 row'>
            <div className='card-body'>
              <h4 className='card-label fs-5'>{formatMessage({ id: 'Billing' })}</h4>
              <div className='col-md-6 row bg-gray-100 mx-0 gap-3 padding-16px'>
                <div className='d-flex border-bottom border-secondary border-2 p-0 dark-border'>
                  <p className='col-6 mb-0 pb-3 text-gray-700 font-size-13'>
                    {formatMessage({ id: 'Current Plan' })}
                  </p>
                  <p className='col-6 mb-0 font-size-13'>{`${selected} (${billingData?.status.replace(
                    '_',
                    ' '
                  )})`}</p>
                </div>
                <div className='d-flex border-bottom border-secondary border-2 p-0 dark-border'>
                  <p className='col-6 mb-0 pb-3 text-gray-700 font-size-13'>
                    {formatMessage({ id: 'Amount' })}
                  </p>
                  <p className='col-6 mb-0 font-size-13'>
                    {billingData?.currency_code}
                    {billingData?.currency_code === 'INR' ? ' ₹' : ' $'}
                    {billingData?.subscription_items[0].amount > 0
                      ? (billingData?.subscription_items[0].amount / 100)?.toFixed(2)
                      : billingData?.subscription_items[0].amount?.toFixed(2)}
                  </p>
                </div>
                <div className='d-flex border-bottom border-secondary border-2 p-0 dark-border'>
                  <p className='col-6 mb-0 pb-3 text-gray-700 font-size-13'>
                    {' '}
                    {formatMessage({ id: 'Next Billing Amount' })}
                  </p>
                  <p className='col-6 mb-0  font-size-13'>
                    {billingData?.currency_code}
                    {billingData?.currency_code === 'INR' ? ' ₹' : ' $'}
                    {billingData?.subscription_items[0].amount > 0
                      ? (billingData?.subscription_items[0].amount / 100)?.toFixed(2)
                      : billingData?.subscription_items[0].amount?.toFixed(2)}
                  </p>
                </div>
                <div className='d-flex border-bottom border-secondary border-2 p-0 dark-border'>
                  <p className='col-6 mb-0 pb-3 text-gray-700 font-size-13'>
                    {' '}
                    {formatMessage({ id: 'Next Billing Date' })}
                  </p>

                  <p className='col-6 mb-0 font-size-13'>
                    {new Date(billingData?.next_billing_at * 1000).toDateString()}
                  </p>
                </div>
              </div>

              <h6 className='my-4 font-size-13'>
                {formatMessage({
                  id: 'You can manage your subscription, payment menthod, and download invoices from your billing portal.',
                })}
              </h6>
              <div className='d-flex my-5 gap-3 flex-wrap'>
                <BasicButton
                  buttonText={formatMessage({ id: 'Update Subscription' })}
                  height='44px'
                  color='#4776E6'
                  textColor='white'
                  padding='12px 24px'
                  onClick={() => {
                    setShowBillingModal(true)
                  }}
                  btnColor='btn_bg_color'
                />
                <BasicButton
                  buttonText={formatMessage({ id: 'Access billing portal' })}
                  height='44px'
                  color='#4776E6'
                  textColor='white'
                  padding='12px 24px'
                  onClick={() => {
                    onSubmitAccess()
                  }}
                  loading={accessLoading}
                  disabled={accessLoading}
                  btnColor='btn_bg_color'
                />
              </div>
            </div>
          </div>
        )

      }

    </>

  )
}
