import clsx from 'clsx'
import {PageTitle, ToolbarType, useLayout} from '../../core'
import {Toolbar} from './Toolbar'
import {PageTitleWrapper} from './page-title'
import {useLocation} from 'react-router-dom'
// import {KTSVG, toAbsoluteUrl} from '../../../helpers'
import {useIntl} from 'react-intl'
import Tabs, {Tab} from 'react-best-tabs'
import 'react-best-tabs/dist/index.css'
import {User} from '../../../../app/modules/profile/components/User'
// import {Billing} from '../../../../app/modules/profile/components/Billing'
// import {Team} from '../../../../app/modules/profile/components/Team'
// import {EmailIntegration} from '../../../../app/modules/profile/components/EmailIntegration'
// import {Locale} from '../../../../app/modules/profile/components/Locale'
// import {NotificationPreferences} from '../../../../app/modules/profile/components/NotificationPreferences'
// import {Referral} from '../../../../app/modules/profile/components/Referral'

import {
  profileBreadCrumbs,
  userInitialValues,
} from '../../../../app/modules/profile/core/_constants'
import {useEffect, useState} from 'react'
import {useAuth} from '../../../../app/modules/auth'
import {getCountry, profileData} from '../../../../app/modules/profile/core/_requests'
import {toast} from 'react-toastify'
import { CountryModel } from '../../../../app/modules/profile/core/_models'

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
  } = useAuth()
  const [getApiLoading, setApiLoading] = useState(false)
  const [imgName, setImgName] = useState<string>()
  const [countryOptions,setcountryOptions] = useState<any[]>([])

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

            <Tab title={formatMessage({id: 'Activity'})}></Tab>
            <Tab title={formatMessage({id: 'Team'})}></Tab>

            {/* <Tab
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
            </Tab> */}
            {/* <Tab title={formatMessage({id: 'Email Integration'})} className='mr-3 mt-2'>
              <div className='mt-4'>
                <EmailIntegration
                  key={key}
                  companyId={companyId}
                  getMailInformation={getMailInformation}
                  customsmtpRadio={customsmtpRadio}
                  foundercrateRadio={foundercrateRadio}
                  sendgridRadio={sendgridRadio}
                  postmarkRadio={postmarkRadio}
                  emailSignature={emailSignature}
                />
              </div>
            </Tab> */}
            {/* <Tab title={formatMessage({id: 'Locale'})} className='mr-3 mt-2'>
              <div className='mt-4'>
                <Locale key={key} getLocaleApiLoading={getLocaleApiLoading} />
              </div>
            </Tab>
            <Tab title={formatMessage({id: 'Notification Preferences'})} className='mr-3 mt-2'>
              <div className='mt-4'>
                <NotificationPreferences
                  key={key}
                  getPreferences={getPreferences}
                  setGetPreferences={setGetPreferences}
                  getPreferencesApiLoading={getPreferencesApiLoading}
                />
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
            </Tab> */}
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
