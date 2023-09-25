/* eslint-disable react/jsx-no-target-blank */
import {useIntl} from 'react-intl'
import {useAuth} from '../../../../app/modules/auth'
import {useNavigate} from 'react-router-dom'
import '../../styles/sidebar.scss'
const SidebarFooter = () => {
  const {formatMessage} = useIntl()
  const {logout} = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    navigate('/auth/login')
    logout()
  }
  return (
    <div
      className='app-sidebar-footer d-flex flex-column justify-content-end px-8 mb-10 '
      id='kt_app_sidebar_footer'
    >
      <button
        id='sidebar-logout'
        className='border border-white btn text-white font-size-13 font-weight-400 height-36 d-flex align-items-center justify-content-center px-3'
        onClick={handleLogout}
      >
        {formatMessage({id: 'Logout'})}
      </button>
    </div>
  )
}

export {SidebarFooter}
