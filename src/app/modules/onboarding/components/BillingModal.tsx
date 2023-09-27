import {Dispatch, SetStateAction, useEffect, useState} from 'react'
import {Modal} from 'react-bootstrap'
import {useIntl} from 'react-intl'
import {updateBillingAccess} from '../../profile/core/_requests'
import {BasicButton} from '../../widgets/components/UI/BasicButton'
import {ToolTipUI} from '../../widgets/components/UI/ToolTipUI'
import {toast} from 'react-toastify'
import {useAuth} from '../../auth'
import {Toaster} from '../../widgets/components/General/Toaster'
import indianFlag from '../../../../_metronic/assets/images/svg/onboarding/indianFlag.svg'
// import {americanFlag} from '../../../../_metronic/assets/images/svg/onboarding/american.png'
import '../styles/onboarding.scss'
export const BillingModal = ({
  modalShow,
  setModalShow,
  currentState,
  setCurrentState,
  selected,
  setSelected,
  currencyBill,
  plans,
  setPrice,
  upgrade,
  getBillingDetails,
  onAccessBillingPortal,
}: {
  modalShow: boolean
  setModalShow: Dispatch<SetStateAction<boolean>>
  currentState: string
  setCurrentState?: Dispatch<SetStateAction<string>>
  selected: string
  setSelected?: Dispatch<SetStateAction<string>>
  currencyBill: string
  setPrice?: Dispatch<SetStateAction<string>>
  upgrade: boolean
  getBillingDetails?: () => Promise<void>
  plans: {
    title: string
    curreny: string
    priceMonthINR: string
    priceAnnualINR: string
    priceMonthUSD: string
    priceAnnualUSD: string
    custom: boolean
    label?: string
    features: {title: string; supported: boolean}[]
  }[]
  onAccessBillingPortal?: () => Promise<void>
}) => {
  const [localBilling, setlocalBilling] = useState<string>('Monthly')
  const [localPlan, setlocalPlan] = useState<any | undefined>('Basic')
  const [localPrice, setlocalPrice] = useState('0')
  const [loading, setLoading] = useState(false)
  const [selectedCurrency, setSelectedCurrency] = useState('USD')

  const handleCurrencyChange = (event: any) => {
    setSelectedCurrency(event.target.value)
  }
  const {formatMessage} = useIntl()

  const {setBillingData, setShowBillingModal, setShowBillingAccessModal, setBillingPortalUrl} =
    useAuth()
  const onUpgradePlan = async () => {
    try {
      if (upgrade) {
        setLoading(true)
        const chargebeePlanId = `${localPlan}-${currencyBill}-${localBilling}`
        const {
          data: {success, errors},
        } = await updateBillingAccess(chargebeePlanId)
        if (success) {
          setLoading(false)
          setModalShow(false)
          toast.success(formatMessage({id: 'Successful Update Plan'}))
          const result: any = await getBillingDetails!()
          setBillingData(result)
        } else {
          setLoading(false)
          setModalShow(false)
          errors.forEach((error: string) => {
            toast.error(formatMessage({id: error}))
          })
          if (errors.includes('Please add a payment method from the billing portal.')) {
            if (onAccessBillingPortal) {
              const urlData: any = await onAccessBillingPortal!()
              setBillingPortalUrl(urlData)
              setShowBillingModal(false)
              setShowBillingAccessModal(true)
            }
          }
        }
      }
      if (setCurrentState && setSelected && setPrice) {
        setCurrentState(localBilling)
        setSelected(localPlan)
        setPrice(localPrice)
        setModalShow(false)
      }
    } catch (err) {
      setLoading(false)
      console.log(err)
    }
  }

  useEffect(() => {
    setlocalBilling(currentState)
    setlocalPlan(selected)
  }, [currentState, selected, modalShow])

  const featuresList = {
    Starter: [
      {
        title: '100% Cloud Based',

        supported: true,
      },

      {
        title: '3 Active Campaigns',

        supported: true,
      },

      {
        title: 'Daily Activity Limit (Limited)',

        supported: true,
      },

      {
        title: 'Supports All LinkedIn Account Types (LinkedIn Basic, Premium & Sales Navigator)',

        supported: true,
      },

      {
        title: 'Lead Export',

        supported: true,
      },

      {
        title: 'Campaign Analytics',

        supported: true,
      },

      {
        title: 'Priority Support',

        supported: false,
      },

      {
        title: 'Inbox (Coming Soon)',

        supported: false,
      },
    ],

    Business: [
      {
        title: 'Everything included in Professional Plan',

        supported: true,
      },

      {
        title: 'Team Management',

        supported: true,
      },

      {
        title: 'Role management',

        supported: true,
      },

      {
        title: 'Lead Transfer',

        supported: true,
      },

      {
        title: '5 Members',

        supported: true,
      },

      {
        title: 'Additional Member $27/month',

        supported: true,
      },

      {
        title: 'Coming Soon',

        supported: true,
      },
    ],

    Professional: [
      {
        title: 'Everything included in Starter Plan',

        supported: true,
      },

      {
        title: 'Unlimited Active Campaigns',

        supported: true,
      },

      {
        title: 'Daily Activity Limit (Full)',

        supported: true,
      },

      {
        title: 'LinkedIn Profile Shield',

        supported: true,
      },

      {
        title: 'Team Management',

        supported: true,
      },

      {
        title: 'Additional Member $37/month',

        supported: true,
      },

      {
        title: 'Lead Transfer',

        supported: true,
      },

      {
        title: 'AI Assistant (Coming Soon)',

        supported: true,
      },

      {
        title: 'Email Campaigns (Coming Soon)',

        supported: false,
      },
    ],
  }
  return (
    <>
      <Toaster />
      <Modal
        size='xl'
        show={modalShow}
        onHide={() => setModalShow(false)}
        aria-labelledby='contained-modal-title-vcenter'
        centered
      >
        <Modal.Header closeButton>
          <div className=' d-flex fw-bold'>
            <h2 className='font-size-20'>{formatMessage({id: 'Upgrade your plan'})}</h2>{' '}
            <ToolTipUI
              tooltipText={formatMessage({
                id: 'GLOBAL.TOOLTIP.BILLING.UPGRADE_PLAN',
              })}
            />
          </div>
        </Modal.Header>
        <Modal.Body className='py-3'>
          <div className='pb-4'>
            <div className='d-flex justify-content-center'>
              <div className='d-flex border border-dark main-block rounded-4 main-block'>
                <div
                  className={`${
                    localBilling === 'Monthly' ? 'active-button' : 'inactive-button'
                  } d-flex justify-content-center time-period`}
                  onClick={() => {
                    setlocalPlan(plans[0].title)
                    currencyBill === 'USD'
                      ? setlocalPrice(plans[0]?.priceMonthUSD)
                      : setlocalPrice(plans[0]?.priceMonthINR)
                    setlocalBilling('Monthly')
                  }}
                >
                  Monthly
                </div>
                <div
                  className={`${
                    localBilling === 'Quarterly' ? 'active-button' : 'inactive-button'
                  } d-flex justify-content-center time-period`}
                  onClick={() => {
                    setlocalPlan(plans[0].title)
                    currencyBill === 'USD'
                      ? setlocalPrice(plans[0]?.priceMonthUSD)
                      : setlocalPrice(plans[0]?.priceMonthINR)
                    setlocalBilling('Quarterly')
                  }}
                >
                  <div className='d-flex flex-column'>
                    Quarterly
                    <small className='font-color'>Save up to 15%</small>
                  </div>
                </div>
                <div
                  className={`${
                    localBilling === 'Yearly' ? 'active-button' : 'inactive-button'
                  } d-flex justify-content-center time-period`}
                  onClick={() => {
                    setlocalPlan(plans[0].title)
                    currencyBill === 'USD'
                      ? setlocalPrice(plans[0]?.priceAnnualUSD)
                      : setlocalPrice(plans[0]?.priceAnnualINR)
                    setlocalBilling('Yearly')
                  }}
                >
                  <div className='d-flex flex-column'>
                    Yearly
                    <small className='font-color'>Save up to 30%</small>
                  </div>
                </div>
              </div>
              <div className='ms-4 mt-4'>
                <select
                  id='currency'
                  className='currency-width'
                  value={selectedCurrency}
                  onChange={handleCurrencyChange}
                >
                  <optgroup label='USD'>
                    <option value='USD'>
                      <img src={indianFlag} alt='USD' /> USD
                    </option>
                  </optgroup>
                  <optgroup label='INR'>
                    <option value='INR'>
                      <img src={indianFlag} alt='INR' /> INR
                    </option>
                  </optgroup>
                </select>
              </div>
            </div>
            <div className='row mt-10'>
              <div className='col-4'>
                <div className='card border'>
                  <div className='card-body'>
                    <div className='card-title'>
                      <div className='price-header'>Starter</div>
                      <div className='price'>
                        <span className='align-top'>$</span>
                        <span className='price-text'>23</span>
                        <span className='after-text'>/month</span>
                      </div>
                    </div>
                    <div className='card-text card-list'>
                      <ul className='feature mt-4'>
                        {featuresList.Starter.map((feature, index) => (
                          <li key={index} className='my-3'>
                            {feature.title}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className='col-10 btn trial-btn text-center mt-5'>Start free trial</div>
                    <div className='fst-italic text-center my-1 text-dark font-size-14'>
                      *No Credit Card Required
                    </div>
                    <div className='text-center free-trial mt-8 mb-4'>7 days free trial</div>
                  </div>
                </div>
              </div>
              <div className='col-4'>
                <div className='card border orange'>
                  <div className='card-body'>
                    <div className='card-title'>
                      <div className='price-header'>Professional</div>
                      <div className='price'>
                        <span className='align-top text-white'>$</span>
                        <span className='price-text text-white'>37</span>
                        <span className='after-text text-white'>/month</span>
                      </div>
                    </div>
                    <div className='card-text card-list'>
                      <ul className='feature mt-4  text-white'>
                        {featuresList.Professional.map((feature, index) => (
                          <li key={index} className='my-3'>
                            {feature.title}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className='col-10 btn center-trial-btn text-center mt-5'>
                      Start free trial
                    </div>
                    <div className='fst-italic text-center my-1 text-light font-size-14'>
                      *No Credit Card Required
                    </div>
                    <div className='text-center free-trial text-light mt-8 mb-4'>
                      7 days free trial
                    </div>
                  </div>
                </div>
              </div>
              <div className='col-4'>
                <div className='card border'>
                  <div className='card-body'>
                    <div className='card-title'>
                      <div className='price-header'>Business</div>
                      <div className='price'>
                        <span className='align-top'>$</span>
                        <span className='price-text'>83</span>
                        <span className='after-text'>/month</span>
                      </div>
                    </div>
                    <div className='card-text card-list'>
                      <ul className='feature mt-4'>
                        {featuresList.Business.map((feature, index) => (
                          <li key={index} className='my-3'>
                            {feature.title}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className='col-10 btn trial-btn text-center mt-5'>Start free trial</div>
                    <div className='fst-italic text-center my-1 text-dark font-size-14'>
                      *No Credit Card Required
                    </div>
                    <div className='text-center free-trial mt-8 mb-4'>7 days free trial</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <div className='w-100 d-flex justify-content-md-end justify-content-around gap-3'>
            <BasicButton
              buttonText={formatMessage({id: 'Cancel'})}
              onClick={() => setModalShow(false)}
              border='none'
              color='#F5F8FA'
              textColor='#5E6278'
              height='44'
              padding='12px 22px'
              minWidth={91}
            />
            <BasicButton
              buttonText={formatMessage({id: 'Update plan'})}
              border='none'
              color='#4776E6'
              textColor='#FFFFFF'
              height='44'
              padding='12px 24px'
              minWidth={137}
              onClick={onUpgradePlan}
              loading={loading}
              disabled={loading || (localPlan === selected && currentState === localBilling)}
            />
          </div>
        </Modal.Footer>
      </Modal>
    </>
  )
}
