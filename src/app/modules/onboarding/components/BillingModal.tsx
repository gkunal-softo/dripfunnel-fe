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
import {useLocation} from 'react-router-dom'
// import {americanFlag} from '../../../../_metronic/assets/images/svg/onboarding/american.png'
import '../styles/onboarding.scss'
import {getLocation, getPlans} from '../core/_requests'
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
  const [selectedCurrency, setSelectedCurrency] = useState('INR')
  const [plan, setPlans] = useState<any>([])
  const [currencyCode, setCurrencyCode] = useState('INR')
  const [active, setActive] = useState('Yearly')
  const [clicked, setClickedId] = useState<string | null>(null)
  const [selectedIds, setSelectedIds] = useState<any>([]);

  const handleCurrencyChange = (event: any) => {
    setSelectedCurrency(event.target.value)
    setCurrencyCode(event.target.value)
  }
  const {formatMessage} = useIntl()
  const location = useLocation()
  const {
    setBillingData,
    setShowBillingModal,
    setShowBillingAccessModal,
    setBillingPortalUrl,
    setSelectedPlan,
    selectedPlan
  } = useAuth()

  const onUpgradePlan = async () => {
    try {
      if (upgrade) {
        setLoading(true)
        const {
          data: {success, errors},
        } = await updateBillingAccess(clicked)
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

  useEffect(() => {
    const getTimeZone = async () => {
      try {
        const {
          data: {country_name},
        } = await getLocation()
        if (country_name === 'India') {
          setSelectedCurrency('INR')
          setCurrencyCode('INR')
        } else {
          setSelectedCurrency('USD')
          setCurrencyCode('USD')
        }
      } catch (err) {
        console.log(err)
      }
    }
    getTimeZone()
  }, [])

  const getAllPlans = async () => {
    try {
      const {
        data: {data, success, errors},
      } = await getPlans(currencyCode)
      if (success) {
        setPlans(data)
      }
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    getAllPlans()
  }, [currencyCode])

  let featureList1: any = []
  if (active === 'Yearly') {
    featureList1 = plan.filter((item: any) => item.period_unit === 'year')
  }
  if (active === 'Quarterly') {
    featureList1 = plan.filter((item: any) => item.period_unit === 'quarter')
  }
  if (active === 'Monthly') {
    featureList1 = plan.filter((item: any) => item.period_unit === 'month')
  }

  const setPropeties = () => {
    const selectedBenfits = featureList1?.filter((features: any) => features.id === clicked)
    if (selectedBenfits.length > 0) {
      setSelectedPlan(selectedBenfits)
    }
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
                    active === 'Monthly' ? 'active-button' : 'inactive-button'
                  } d-flex justify-content-center time-period`}
                  onClick={() => {
                    setlocalPlan(plans[0].title)
                    setActive('Monthly')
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
                    active === 'Quarterly' ? 'active-button' : 'inactive-button'
                  } d-flex justify-content-center time-period`}
                  onClick={() => {
                    setlocalPlan(plans[0].title)
                    currencyBill === 'USD'
                      ? setlocalPrice(plans[0]?.priceMonthUSD)
                      : setlocalPrice(plans[0]?.priceMonthINR)
                    setlocalBilling('Quarterly')
                    setActive('Quarterly')
                  }}
                >
                  <div className='d-flex flex-column'>
                    Quarterly
                    <small className='font-color'>Save up to 15%</small>
                  </div>
                </div>
                <div
                  className={`${
                    active === 'Yearly' ? 'active-button' : 'inactive-button'
                  } d-flex justify-content-center time-period`}
                  onClick={() => {
                    currencyBill === 'USD'
                      ? setlocalPrice(plans[0]?.priceAnnualUSD)
                      : setlocalPrice(plans[0]?.priceAnnualINR)
                    setlocalBilling('Yearly')
                    setActive('Yearly')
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
                  <option value='USD'>USD</option>
                  <option value='INR'>INR</option>
                </select>
              </div>
            </div>
            <div className='row mt-10'>
              {featureList1.reverse().map((featureItem: any, index: number) => (
                <div key={index} className={'col-4'}>
                  <div
                    className={`card border ${
                      featureItem.title === 'Professional' ? 'professional-background' : ''
                    }${selectedIds.includes(featureItem.id) ? 'selected-card' : ''}`}
                  >
                    <div className='card-body'>
                      <div className='card-title'>
                        <div
                          className={`price-header ${
                            featureItem.title === 'Professional' ? 'text-white' : ''
                          }`}
                        >
                          {featureItem.title}
                        </div>
                        <div className='price'>
                          <span
                            className={`align-top ${
                              featureItem.title === 'Professional' ? 'text-white' : ''
                            }`}
                          >
                            {currencyCode === 'INR' ? '₹' : '$'}
                          </span>
                          <span className='price-text'>
                            {currencyCode === 'INR' ? (
                              <span
                                className={`price-text ${
                                  featureItem.title === 'Professional' ? 'text-white' : ''
                                }`}
                              >
                                {featureItem.period_unit === 'year' ? (
                                  <span className='price-text'>
                                    {Math.ceil(featureItem.price / 12)}
                                  </span>
                                ) : featureItem.period_unit === 'quarter' ? (
                                  <span className='price-text'>
                                    {Math.ceil(featureItem.price / 4)}
                                  </span>
                                ) : (
                                  <span className='price-text'>{Math.ceil(featureItem.price)}</span>
                                )}
                              </span>
                            ) : (
                              <span
                                className={`price-text ${
                                  featureItem.title === 'Professional' ? 'text-white' : ''
                                }`}
                              >
                                {featureItem.period_unit === 'year' ? (
                                  <span className='price-text'>
                                    {Math.ceil(featureItem.price / 12)}
                                  </span>
                                ) : featureItem.period_unit === 'quarter' ? (
                                  <span className='price-text'>
                                    {Math.ceil(featureItem.price / 4)}
                                  </span>
                                ) : (
                                  <span className='price-text'>{Math.ceil(featureItem.price)}</span>
                                )}
                              </span>
                            )}
                          </span>
                          <span
                            className={`after-text ${
                              featureItem.title === 'Professional' ? 'text-white' : ''
                            }`}
                          >
                            /month
                          </span>
                        </div>
                      </div>
                      <div className='card-text card-list'>
                        <ul className='feature mt-4'>
                          {featureItem.features.map((feature: any, featureIndex: number) => (
                            <li
                              key={featureIndex}
                              className={`my-3 ${
                                featureItem.title === 'Professional' ? 'text-white' : ''
                              }`}
                            >
                              {feature.title}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div
                        onClick={() => {
                          setClickedId(featureItem.id)
                          setSelectedIds([featureItem.id]);
                        }}
                        className={`col-10 btn trial-btn text-center mt-5 ${
                          featureItem.title === 'Professional' ? 'trial-btn-professional' : ''
                        }`}
                      >
                        Select Plan
                      </div>
                      <div
                        className={`fst-italic text-center my-1  font-size-14 ${
                          featureItem.title === 'Professional' ? 'text-white' : 'text-dark'
                        }`}
                      >
                        *No Credit Card Required
                      </div>
                      <div
                        className={`text-center free-trial mt-8 mb-4 ${
                          featureItem.title === 'Professional' ? 'text-white' : 'text-dark'
                        }`}
                      >
                        7 days free trial
                      </div>
                    </div>
                  </div>
                </div>
              ))}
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
              disabled={clicked === null}
              buttonText={
                location.pathname.includes('/settings')
                  ? formatMessage({id: 'Update Plan'})
                  : formatMessage({id: 'Continue'})
              }
              border='none'
              color='#4776E6'
              textColor='#FFFFFF'
              height='44'
              padding='12px 24px'
              minWidth={137}
              onClick={() => {
                if (location.pathname.includes('/settings')) {
                  onUpgradePlan()
                } else {
                  setPropeties();
                  setShowBillingModal(false);
                }
              }}
              loading={loading}
            />
          </div>
        </Modal.Footer>
      </Modal>
    </>
  )
}
