import clsx from 'clsx'
import {KTSVG} from '../../../helpers'
import {HeaderUserMenu} from '../../../partials'
import {useLayout} from '../../core'
import {useAuth} from '../../../../app/modules/auth'
import {DisplayImage} from '../../../../app/modules/widgets/components/General/DisplayImage'

const itemClass = 'ms-1 ms-lg-3'
const userAvatarClass = 'symbol-35px symbol-md-40px'
const btnIconClass = 'svg-icon-1'

const Navbar = () => {
  const {config} = useLayout()
  const {currentUser} = useAuth()

  return (
    <div className='app-navbar flex-shrink-0'>
      <div className={clsx('app-navbar-item align-items-stretch', itemClass)}>
        {/* <Search /> */}
      </div>

      <div className={clsx('app-navbar-item', itemClass)}>
        <div
          className={clsx('cursor-pointer symbol', userAvatarClass)}
          data-kt-menu-trigger="{default: 'click'}"
          data-kt-menu-attach='parent'
          data-kt-menu-placement='bottom-end'
        >
          <DisplayImage
            imgName={currentUser?.profileImg}
            width='100%'
            alt='profile'
            fit='contain'
          />
        </div>
        <HeaderUserMenu />
      </div>

      <div className={clsx('app-navbar-item', itemClass)}>
        <p className='m-1 fw-bold'>
          <span className='text-muted font-size-13'>Hi, </span>

          <span className='font-size-13'>{currentUser?.firstName}</span>
        </p>
      </div>
      {config.app?.header?.default?.menu?.display && (
        <div className='app-navbar-item d-none ms-2 me-n3' title='Show header menu'>
          <div
            className='btn btn-icon btn-active-color-primary w-35px h-35px'
            id='kt_app_header_menu_toggle'
          >
            <KTSVG path='/media/icons/duotune/text/txt001.svg' className={btnIconClass} />
          </div>
        </div>
      )}
    </div>
  )
}

export {Navbar}
