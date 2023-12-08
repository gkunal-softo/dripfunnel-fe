import React, {useEffect, useState} from 'react'
import {useIntl} from 'react-intl'
import {BasicButton} from '../../widgets/components/UI/BasicButton'
import {useNavigate} from 'react-router'
import {useAuth} from '../../auth'
import {getIpAddress, getPlans, provisionResources} from '../../onboarding/core/_requests'
import plant from '../../../../_metronic/assets/images/svg/onboarding/plant.svg'
import useGetBillingData from '../../../hooks/useGetBillingData'
import {updateBillingAccess} from '../../profile/core/_requests'
import {toast} from 'react-toastify'
import {Spinner} from '../../widgets/components/General/Spinner'
import {getLocation} from '../../auth/core/_requests'
import {Link} from 'react-router-dom'
import logo from '../../../../_metronic/assets/images/svg/drip-funnel.svg'
import '../styles/onboarding.scss'
import {AiOutlineInfoCircle} from 'react-icons/ai'
import {OverlayTrigger, Tooltip} from 'react-bootstrap'

export const OnboardingPage = () => {
  const {formatMessage} = useIntl()
  const {getBillingDetailsAPI} = useGetBillingData()
  const [getApiLoading, setApiLoading] = useState(true)
  const {
    setShowBillingModal,
    setBillingData,
    setNewTeam,
    selectedPlan,
    setUserToken,
    saveAuth,
    setSelectedPlan,
    active,
    currencyCode,
    setCurrencyCode,
    billingData,
    setSelectedCurrency,
    plans,
    setPlans,
  } = useAuth()

  useEffect(() => {
    if (billingData) {
      setCurrencyCode(billingData.currency.toUpperCase())
      setSelectedCurrency(billingData.currency.toUpperCase())
    }
  }, [billingData])

  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const initialValues = {
    linkedinEmail: '',
    linkedinPassword: '',
  }
  const onUpgradePlan = async (selected: string, price_id: string) => {
    try {
      setLoading(true)
      const [updateBillingResponse] = await Promise.all([
        updateBillingAccess(selected, price_id, currencyCode === 'INR' ? 'IN' : 'USD'),
        provisionResources(),
      ])
      const {
        data: {success, errors},
      } = updateBillingResponse

      if (success) {
        const result: any = await getBillingDetailsAPI!()
        if (result) {
          const tokenObj = {
            token: result.token,
          }
          await saveAuth(tokenObj)
          setUserToken(result.token)
          setBillingData(result.billingDetails)
          toast.success(formatMessage({id: 'Successfully Onboarded'}))
          navigate('/campaigns')
        }
      } else {
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
        setLoading(false)
      }
    } catch (err) {
      console.log(err)
      setLoading(false)
    } finally {
      setLoading(false)
    }
  }

  const getAllPlans = async () => {
    setApiLoading(true)
    try {
      const response = await fetch(`https://api.ipify.org/`)
      const ip: any = await response.text()
      const {
        data: {data, success, errors},
      } = await getPlans(ip, currencyCode)

      if (success) {
        const defaultPlan = data.filter((plan: any) => {
          if (plan.currency_code === 'INR') {
            return plan?.default === 'true'
          } else if (plan.currency_code === 'USD') {
            return plan?.default === 'true'
          }
        })
        setPlans(data)
        setApiLoading(false)
        setSelectedPlan(defaultPlan)
      }
    } catch (err) {
      const {
        data: {data, success, errors},
      } = await getPlans(undefined, currencyCode)
      if (success) {
        setCurrencyCode(data[0]?.currency_code)
        const defaultPlan = data.filter((plan: any) => {
          if (plan.currency_code === 'INR') {
            return plan?.default === 'true'
          } else if (plan.currency_code === 'USD') {
            return plan?.default === 'true'
          }
        })
        setPlans(data)
        setSelectedPlan(defaultPlan)
      }
      console.log(err)
      setApiLoading(false)
    } finally {
      setApiLoading(false)
    }
  }

  const continueConnect = async () => {
    try {
      await onUpgradePlan(selectedPlan[0]?.title, selectedPlan[0]?.price_id)
    } catch (err) {
      console.log(err)
    }
  }
  const [windowSize, setWindowSize] = useState({width: window.innerWidth})
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({width: window.innerWidth})
    }
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  useEffect(() => {
    getAllPlans()
  }, [currencyCode])

  return (
    <>
      {getApiLoading ? (
        <Spinner placement={true} />
      ) : (
        <>
          <div className='d-flex flex-column justify-content-center vh-100'>
            <div className='text-center mb-4'>
              <img src={logo} alt='logo' width='180' height='50' />
            </div>
            {windowSize.width > 450 ? (
              <div className='d-flex justify-content-center align-items-center  text-black my-5'>
                <div className='company-container container-border d-flex flex-column justify-content-center w-lg-35 px-17'>
                  <div className='font-size-24'>
                    <span className='fw-bold text-white text-dark'>
                      {formatMessage({id: 'Choose plan'})}
                    </span>
                  </div>
                  <div className='mt-8'>
                    <div className='d-flex flex-row justify-content-start'>
                      <div className='col-12'>
                        <div className='d-flex justify-content-start'>
                          <img src={plant} className='plant mb-1' alt='plant' />
                          <div className='d-flex flex-column mb-2'>
                            <span className='font-size-20 fw-bold m-0 mb-2 text-white text-dark'>
                              {selectedPlan[0]?.title}
                              {active && (
                                <span className='mx-2 font-size-16 text-white text-dark'>
                                  ({active.charAt(0).toUpperCase() + active.slice(1) + 'ly'})
                                </span>
                              )}
                            </span>
                            <span className='font-size-18 fw-semibold fst-italic text-white text-dark'>
                              {formatMessage({
                                id: `${selectedPlan[0]?.trial_period} ${selectedPlan[0]?.trial_period_unit} Free trial`,
                              })}
                            </span>
                            <span className='d-flex align-items-center gap-2'>
                              <p className='m-0 text-muted credit-button mt-1 text-white '>
                                {' '}
                                {formatMessage({id: '*No Credit Card Required'})}
                              </p>
                            </span>
                          </div>
                          <div className='fw-bold font-size-14 text-black mt-2'>
                            <Link
                              to=''
                              onClick={() => setShowBillingModal(true)}
                              className='link-primary'
                            >
                              {formatMessage({id: 'Change Plan'})}
                            </Link>
                          </div>
                        </div>
                        <div className='mt-6 pe-8'>
                          {selectedPlan[0]?.features?.map((feature: any, index: number) => (
                            <li className='plan-list text-white text-dark' key={index}>
                              {feature.title === 'Daily Activity Limit (Full)' ||
                              feature.title === 'Daily Activity Limit (Limited)' ? (
                                <OverlayTrigger
                                  placement='top'
                                  overlay={
                                    <Tooltip id={`tooltip-${index}`} className='primary-tooltip'>
                                      Daily sending limits:
                                      <br />
                                      Connection requests: 75
                                      <br />
                                      Connection by emails: 100
                                      <br />
                                      Messages: 100 (or 150 for premium users)
                                      <br />
                                      InMails: 25
                                      <br />
                                      Profile Views: 200 (or 400 for premium users)
                                      <br />
                                      Skill endorsements: 50 (or 100 for premium users)
                                      <br />
                                      Likes: 50 (or 100 for premium users)
                                      <br />
                                      Profile follows: 50 (or 100 for premium users)
                                    </Tooltip>
                                  }
                                >
                                  {({ref, ...triggerHandler}) => (
                                    <span ref={ref} {...triggerHandler}>
                                      {feature.title}
                                      <AiOutlineInfoCircle
                                        className='ms-1'
                                        style={{fontSize: '24px'}}
                                      />
                                    </span>
                                  )}
                                </OverlayTrigger>
                              ) : (
                                feature.title
                              )}
                            </li>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className='d-flex flex-row justify-content-end mt-7'>
                      <div>
                        <BasicButton
                          buttonText={formatMessage({id: 'Continue'})}
                          onClick={() => continueConnect()}
                          minWidth={89}
                          height='40px'
                          color='var(--orange-color)'
                          hoverColor='var(--orange-hover-color)'
                          textColor='#FFFFFF'
                          padding='12px 10px'
                          disabled={false}
                          loading={loading}
                          border='1px solid #F5F8FA'
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className='d-flex justify-content-center align-items-center text-black'>
                  <div className='company-container d-flex flex-column justify-content-center py-10 w-90 px-10'>
                    <div className='font-size-20'>
                      <span className='fw-bold text-white'>
                        {formatMessage({id: 'Choose plan'})}
                      </span>
                    </div>
                    <div className=' mt-8'>
                      <div className='d-flex flex-row justify-content-start'>
                        <div className='col-12'>
                          <div className='d-flex justify-content-start'>
                            <img src={plant} className='plant mt-4' alt='plant' />
                            <div className='d-flex flex-column mb-2'>
                              <h2 className='font-size-16 fw-bold m-0 mb-2 text-white'>
                                {selectedPlan[0]?.title}
                              </h2>
                              <span className='mx-2 font-size-16 text-white'>
                                ({active.charAt(0).toUpperCase() + active.slice(1) + 'ly'})
                              </span>
                              <span className='font-size-14 fw-semibold fst-italic text-white'>
                                {formatMessage({
                                  id: `${selectedPlan[0]?.trial_period} ${selectedPlan[0]?.trial_period_unit} Free trial`,
                                })}
                              </span>
                              <div>
                                <span className='d-flex align-items-center gap-2 text-white'>
                                  <p className='m-0 text-muted credit-button mt-2'>
                                    {' '}
                                    {formatMessage({id: '*No Credit Card Required'})}
                                  </p>
                                </span>
                              </div>
                            </div>
                            <div className=' fw-bold font-size-14 text-black mt-2'>
                              <Link
                                to=''
                                onClick={() => setShowBillingModal(true)}
                                className='link-primary'
                              >
                                {formatMessage({id: 'Change Plan'})}
                              </Link>
                            </div>
                          </div>
                          <div className='mt-6 pe-8 text-white'>
                            {selectedPlan[0]?.features?.map((feature: any, index: number) => (
                              <li className='plan-list' key={index}>
                                {feature.title}
                              </li>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className='d-flex flex-row justify-content-end'>
                        <div className='mt-7'>
                          <BasicButton
                            buttonText={formatMessage({id: 'Continue'})}
                            onClick={() => continueConnect()}
                            minWidth={89}
                            height='40px'
                            color='var(--orange-color)'
                            hoverColor='var(--orange-hover-color)'
                            textColor='#fff'
                            padding='12px 10px'
                            disabled={false}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </>
      )}
    </>
  )
}
