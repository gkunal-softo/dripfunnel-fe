import clsx from 'clsx'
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
  getPendingUsers
} from '../../../../app/modules/profile/core/_requests'
import {toast} from 'react-toastify'
import {CountryModel} from '../../../../app/modules/profile/core/_models'
import useGetBillingData from '../../../../app/hooks/useGetBillingData'
import { Team } from '../../../../app/modules/profile/components/Team'

const ToolbarWrapper = () => {
  const location = useLocation()
  const {formatMessage} = useIntl()
  const {config, classes} = useLayout()
  const [key, setKey] = useState(1)
  const {
    currentUser,
    setCurrentUser,
    companyId,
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
  const {getBillingDetailsAPI, onAccessBillingPortal} = useGetBillingData(companyId!)
  const [referral, setReferral] = useState<string>()
  const [paypalId, setPaypalId] = useState<string>()
  const [totalEarning, setTotalEarning] = useState<string>()
  const [totalReferred, setTotalReferred] = useState<string>()
  const [userList, setUserList] = useState<any[]>([])
  const [pendingUsersList, setPendingUsersList] = useState<any[]>([])

  // api calling starts

  //Billing API Call

  useEffect(() => {
    const plan: any = billingData?.subscription_items[0].item_price_id?.split('-')
    if (plan) {
      setSelected(plan[0])
      setCurrencyBill(plan[1])
      setCurrentState(plan[2])
    }
  }, [billingData]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const getProfileInfo = async () => {
      try {
        if (companyId) {
          setApiLoading(true)
          const {
            data: {success, data, errors},
          } = await profileData(companyId)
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
        }
      } catch (err) {
        setApiLoading(false)
        console.log(err)
      }
    }
    getProfileInfo()
  }, [companyId]) // eslint-disable-line react-hooks/exhaustive-deps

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
        if (companyId) {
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
        }
      } catch (err) {
        setGetLocaleApiLoading(false)
        console.log(err)
      }
    }
    getCompanyMeta()
  }, [companyId]) // eslint-disable-line react-hooks/exhaustive-deps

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
      setBillingData(result.output)
    }
    if (companyId) {
      getBillingDetails()
    }
  }, [companyId]) // eslint-disable-line react-hooks/exhaustive-deps

  const getPendingUserList = async () => {
    if (companyId) {
      try {
        const {
          data: {success, data, errors},
        } = await getPendingUsers(companyId)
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
  }
  const getUsersList = async () => {
    if (companyId) {
      try {
        const {
          data: {success, data, errors},
        } = await getUserList(companyId)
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
  }
  useEffect(() => {
    if (companyId) {
      getUsersList()
      // getPendingUserList()
    }
  }, [companyId]) // eslint-disable-line react-hooks/exhaustive-deps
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
             <Tab
              title={formatMessage({id: 'Team'})}
              className={`mr-3 mt-2`}
            >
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
