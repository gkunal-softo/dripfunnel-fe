import {useEffect} from 'react'
import {Outlet, useLocation} from 'react-router-dom'
import {toAbsoluteUrl} from '../../../../../_metronic/helpers/AssetHelpers'
import {useIntl} from 'react-intl'
import '../styles/index.scss'
export const Layout = () => {
  const {formatMessage} = useIntl()
  const {pathname} = useLocation()
  const pathArray = [
    '/terms-of-use',
    '/privacy-policy',
    '/onboarding/',
    '/onboarding/company-details',
    '/onboarding/initialize-round',
    '/onboarding/team-members',
  ]
  useEffect(() => {
    const root = document.getElementById('root')
    if (root) {
      root.style.height = '100%'
    }
    return () => {
      if (root) {
        root.style.height = 'auto'
      }
    }
  }, [])

  return (
    <div
    // className={
    //   pathArray.includes(pathname)
    //     ? `founder-crate-background `
    //     : 'founder-crate-bg founder-crate-background'
    // }
    >
      {/* begin::Body */}
      <div className='d-flex flex-column flex-lg-row flex-column-fluid h-100 layout'>
        <div className='w-lg-50 dripfunnel-bg'>
          <div className='ms-10 welcome'>
            <div className='founder-create-logo'>
              <img src={toAbsoluteUrl('/media/logos/dripfunnelMainLogo.svg')} alt='Logo' />
            </div>
            <div className='text-white font-size-24 fw-bolder'>Drive Sales on Autopilot,</div>
            <div className='text-white font-size-24 fw-bolder'>Even While You Sleep.</div>
          </div>

          <div className='info d-flex font-size-14 mt-auto m-24px'>
            <div className='text-white me-auto'>
              &copy; {new Date().getFullYear()} {formatMessage({id: 'DripFunnel'})}
            </div>
            <a href='https://www.dripfunnel.com/privacypolicy.html' className='me-24px text-white'>
              {formatMessage({id: 'Privacy Policy'})}
            </a>
            <a href='https://www.dripfunnel.com/termsofservice.html' className='me-24px text-white'>
              {formatMessage({id: 'Terms of use'})}
            </a>
            <a href='mailto:contact@dripfunnel.com' className='text-white'>
              {formatMessage({id: 'Support'})}
            </a>
          </div>
        </div>
        {/* begin::Form */}
        {/* <div
          className={`d-flex flex-center flex-column   ${
            pathArray.includes(pathname) ? 'col-md-10' : 'col-3-5'
          }`}
        > */}
        {/* begin::Wrapper */}
        {/* <div className='w-100 px-5 pt-11 px-md-20 pt-md-15 pb-md-12 card card-stretch mb-8 '>
            <Outlet />
          </div> */}
        {/* end::Wrapper */}
        {/* begin::Footer */}

        {/* begin::Links */}
        {/* <div className='d-md-flex flex-md-row fw-semibold text-white fs-base justify-content-md-between w-100 d-flex flex-column align-items-center'>
            <p className='text-white m-0'>
              {new Date().getFullYear()} &copy; {formatMessage({id: 'DripFunnel'})}
            </p>
            <div className='d-flex'>
              <a href='https://www.dripfunnel.com/termsofservice.html' className='me-4 text-white'>
                {formatMessage({id: 'Terms of use'})}
              </a>

              <a href='https://www.dripfunnel.com/privacypolicy.html' className='text-white'>
                {formatMessage({id: 'Privacy Policy'})}
              </a>
            </div>
          </div> */}
        {/* end::Links */}
        {/* </div> */}
        {/* end::Footer */}
        {/* </div> */}
        {/* end::Form */}

        {/* end::Body */}
        {/* <div className='d-flex flex-column flex-lg-row flex-column-fluid h-100'> */}
        {/* begin::Body */}
        <div className='d-flex flex-column flex-lg-row-fluid w-lg-50 p-10 align-items-center justify-content-center'>
          <div className='d-flex flex-center flex-column flex-lg-row-fluid'>
            <div className='w-lg-500px'>
              <Outlet />
            </div>
          </div>
        </div>
        {/* </div> */}
      </div>
    </div>
  )
}
