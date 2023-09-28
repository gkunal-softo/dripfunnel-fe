import clsx from 'clsx'
import React, { Dispatch, SetStateAction } from 'react'
import {PageTitle, ToolbarType, useLayout} from '../../core'
import {Toolbar} from './Toolbar'
import {PageTitleWrapper} from './page-title'
import {useLocation} from 'react-router-dom'
import {useIntl} from 'react-intl'
import Tabs, {Tab} from 'react-best-tabs'
import 'react-best-tabs/dist/index.css'
import {User} from '../../../../app/modules/profile/components/User'
import {Billing} from '../../../../app/modules/profile/components/Billing'
import {Locale} from '../../../../app/modules/profile/components/Locale'
import {Referral} from '../../../../app/modules/profile/components/Referral'
import {getCompanyMetaIdType} from '../../../../app/modules/profile/core/_models'
import {
  profileBreadCrumbs,
  userInitialValues,
  localeInitialValues,
} from '../../../../app/modules/profile/core/_constants'
import {useEffect, useState} from 'react'
import {useAuth} from '../../../../app/modules/auth'
import {
  getCountry,
  getLocale,
  profileData,
  getReferralData,
  getTotalReferralEarning,
  getUserList,
  getPendingUsers,
} from '../../../../app/modules/profile/core/_requests'
import {toast} from 'react-toastify'
import {CountryModel} from '../../../../app/modules/profile/core/_models'
import useGetBillingData from '../../../../app/hooks/useGetBillingData'
import {Team} from '../../../../app/modules/profile/components/Team'

const ToolbarWrapper = ({setLinkedinSearch,setProfileUrl,setUploadCsv,linkedinSearch,profileUrl,uploadCsv}:{setLinkedinSearch?:Dispatch<SetStateAction<boolean>>, setProfileUrl?:Dispatch<SetStateAction<boolean>>, setUploadCsv?:Dispatch<SetStateAction<boolean>>,linkedinSearch?:boolean, profileUrl?:boolean,uploadCsv?:boolean,}) => {
  const location = useLocation()
  const {formatMessage} = useIntl()
  const {config, classes} = useLayout()
  const [key, setKey] = useState(1)
  const {
    currentUser,
    setCurrentUser,
    setCurrentState,
    setSelected,
    setCurrencyBill,
    billingData,
    selected,
    setBillingData,
  } = useAuth()
  const [getApiLoading, setApiLoading] = useState(false)
  const [imgName, setImgName] = useState<string>()
  const [countryOptions, setcountryOptions] = useState<any[]>([])
  const [getLocaleApiLoading, setGetLocaleApiLoading] = useState(false)
  const {getBillingDetailsAPI, onAccessBillingPortal} = useGetBillingData()
  const [referral, setReferral] = useState<string>()
  const [paypalId, setPaypalId] = useState<string>()
  const [totalEarning, setTotalEarning] = useState<string>()
  const [totalReferred, setTotalReferred] = useState<string>()
  const [userList, setUserList] = useState<any[]>([])
  const [pendingUsersList, setPendingUsersList] = useState<any[]>([])

  // api calling starts

  //Billing API Call

  useEffect(() => {
    if (billingData && Object.keys(billingData).length !== 0) {
      const plan: any = billingData && billingData?.subscription_items[0]?.item_price_id?.split('-')
      if (plan) {
        setSelected(plan[0])
        setCurrencyBill(plan[1])
        setCurrentState(plan[2])
      }
    }
  }, [billingData]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const getProfileInfo = async () => {
      try {
        setApiLoading(true)
        const {
          data: {success, data, errors},
        } = await profileData()
        if (success) {
          setApiLoading(false)
          setImgName(data.profileImage)
          setCurrentUser({
            ...currentUser,
            firstName: data.firstName,
            profileImg: data.profileImage,
          })
          userInitialValues.firstName = data.firstName
          userInitialValues.lastName = data.lastName
          userInitialValues.email = data.email
          userInitialValues.contact = data.contact!
          userInitialValues.country = data.countryId!
          userInitialValues.profileImageId = data.profileImageId!
        } else if (errors) {
          setApiLoading(false)
          errors.forEach((error: string) => {
            toast.error(formatMessage({id: error}))
          })
        }
      } catch (err) {
        setApiLoading(false)
        console.log(err)
      }
    }
    getProfileInfo()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const fetchCountry = async () => {
      const {
        data: {data: countries},
      } = await getCountry()
      const countriesData = countries.map((country: CountryModel) => {
        return {
          id: country.countryId,
          name: country.country_name,
          value: country.countryId,
        }
      })
      setcountryOptions([...countriesData])
    }
    fetchCountry()
  }, [])
  // api calling ends

  useEffect(() => {
    const getCompanyMeta = async () => {
      try {
        setGetLocaleApiLoading(true)
        const {
          data: {success, data, errors},
        } = await getLocale()
        if (success) {
          setGetLocaleApiLoading(false)
          data.map(({key, value}: getCompanyMetaIdType) => {
            return (localeInitialValues[key] = value)
          })
          return null
        } else {
          setGetLocaleApiLoading(false)
          errors.forEach((error: string) => {
            toast.error(formatMessage({id: error}))
          })
        }
      } catch (err) {
        setGetLocaleApiLoading(false)
        console.log(err)
      }
    }
    getCompanyMeta()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const getReferral = async () => {
    try {
      const {
        data: {success, data, errors},
      } = await getReferralData()
      if (success) {
        setReferral(data.referCode)
        setPaypalId(data.paypalEmail)
      } else {
        errors?.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      console.log(err)
    }
  }

  const totalReferralEarning = async () => {
    try {
      const {
        data: {success, data, errors},
      } = await getTotalReferralEarning()
      if (success) {
        setTotalEarning(data.earnings)
        setTotalReferred(data.totalReferred)
      } else {
        errors?.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      console.log(err)
    }
  }
  useEffect(() => {
    getReferral()
    totalReferralEarning()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const getBillingDetails = async () => {
      const result = await getBillingDetailsAPI()
      setBillingData(result)
    }
    getBillingDetails()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const getPendingUserList = async () => {
    try {
      const {
        data: {success, data, errors},
      } = await getPendingUsers()
      if (success) {
        setPendingUsersList(data)
      } else {
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      console.log(err)
    }
  }
  const getUsersList = async () => {
    try {
      const {
        data: {success, data, errors},
      } = await getUserList()
      if (success) {
        setUserList(data)
      } else {
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      console.log(err)
    }
  }
  useEffect(() => {
    getUsersList()
    getPendingUserList()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  if (!config.app?.toolbar?.display) {
    return null
  }

  const isPageTitleVisible = showPageTitle(
    config.app?.toolbar?.layout,
    config.app?.pageTitle?.display
  )
  return (
    <div id='kt_app_toolbar' className={clsx('app-toolbar pt-4')}>
      <div
        id='kt_app_toolbar_container'
        className={clsx(
          'app-container d-md-flex flex-md-column align-items-start flex-column overflow-hidden',
          classes.toolbarContainer.join(' '),
          config.app?.toolbar?.containerClass,
          config.app?.toolbar?.minimize?.enabled ? 'app-toolbar-minimize' : '',
          {
            'container-fluid': config.app?.toolbar?.container === 'fluid',
            'container-xxl': config.app?.toolbar?.container === 'fixed',
          }
        )}
      >
        <div className='d-md-flex justify-content-md-between w-100'>
          {isPageTitleVisible && <PageTitleWrapper />}
          <Toolbar />
        </div>

        {location.pathname.includes('settings') && (
          <Tabs
            activeTab={1}
            className='font-size-13'
            ulClassName='text-muted  dark-border setting-tabs'
            activityClassName='bg-primary'
            onClick={(event, tab) => setKey(tab)}
          >
            <Tab title={formatMessage({id: 'User'})} className='mr-3 mt-2'>
              <PageTitle
                breadcrumbs={profileBreadCrumbs}
                description={formatMessage({id: 'Settings'})}
              >
                {formatMessage({id: 'Settings'})}
              </PageTitle>
              <div className='mt-4 '>
                <User
                  key={key}
                  getApiLoading={getApiLoading}
                  setImgName={setImgName}
                  imgName={imgName}
                  countryOptions={countryOptions}
                />
              </div>
            </Tab>

            {
              <Tab title={formatMessage({id: 'Billing'})} className={`mr-3 mt-2`}>
                <div className='mt-4'>
                  <Billing
                    key={key}
                    billingData={billingData}
                    selected={selected}
                    onAccessBillingPortal={onAccessBillingPortal}
                  />
                </div>
              </Tab>
            }
            <Tab title={formatMessage({id: 'Team'})} className={`mr-3 mt-2`}>
              <div className='mt-4'>
                <Team
                  key={key}
                  userList={userList}
                  pendingUserList={pendingUsersList}
                  getUserList={getUsersList}
                  getPendingUsers={getPendingUserList}
                />
              </div>
            </Tab>

            <Tab title={formatMessage({id: 'Locale'})} className='mr-3 mt-2'>
              <div className='mt-4'>
                <Locale key={key} getLocaleApiLoading={getLocaleApiLoading} />
              </div>
            </Tab>

            <Tab title={formatMessage({id: 'Referral'})} className='mr-3 mt-2'>
              <div className='mt-4'>
                <Referral
                  key={key}
                  paypalId={paypalId}
                  referral={referral}
                  totalEarning={totalEarning}
                  totalReferred={totalReferred}
                  setPaypalId={setPaypalId}
                />
              </div>
            </Tab>
          </Tabs>
        )}

        {location.pathname.includes('campaigns/create-flow') && (
          <div className='d-flex h-55px border-bottom space-between w-100 justify-content-between prospective-investor-tab mobile-box ms-2'>
            <ul className='nav nav-stretch nav-line-tabs nav-line-tabs-2x border-transparent fs-5 flex-nowrap h-lg-30px mt-lg-7'>
                <li className='nav-item mobile-tab font-size-13'>
                  <button className={`${linkedinSearch?'tab-active-state':''} btn nav-item-new mobile-tab font-size-13`} onClick={()=>{setLinkedinSearch!(true);setUploadCsv!(false);setProfileUrl!(false);}}><span className='me-6'>{formatMessage({id: 'Linkedin Search URL'})}</span></button>
                </li>

              
                <li className='nav-item mobile-tab font-size-13'>
                  <button className={`${profileUrl?'tab-active-state':''} btn nav-item-new mobile-tab font-size-13`} onClick={()=>{setProfileUrl!(true);setLinkedinSearch!(false);setUploadCsv!(false);}}><span className='me-6'>{formatMessage({id: 'Paste profile URLs'})}</span></button>
                </li>

             
                <li className='nav-item mobile-tab font-size-13'>
                  <button className={`${uploadCsv?'tab-active-state':''} btn nav-item-new mobile-tab font-size-13`} onClick={()=>{setUploadCsv!(true);setProfileUrl!(false);setLinkedinSearch!(false)}}><span className='me-6'>{formatMessage({id: 'Upload CSV file'})}</span></button>
                </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

const showPageTitle = (appToolbarLayout?: ToolbarType, appPageTitleDisplay?: boolean): boolean => {
  const viewsWithPageTitles = ['classic', 'reports', 'saas']
  if (!appToolbarLayout || !appPageTitleDisplay) {
    return false
  }

  return appPageTitleDisplay && viewsWithPageTitles.some((t) => t === appToolbarLayout)
}

export {ToolbarWrapper}
