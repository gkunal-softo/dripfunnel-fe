/* eslint-disable react/jsx-no-target-blank */
import React from 'react'
import {useIntl} from 'react-intl'
import {SidebarMenuItem} from './SidebarMenuItem'

const SidebarMenuMain = () => {
  const intl = useIntl()


  return (
    <>
      <SidebarMenuItem
        to='/campaigns'
        icon='/media/icons/sidebar/DashboardIcon.svg'
        activeIcon='/media/icons/sidebar/DashboardActiveIcon.svg'
        title={intl.formatMessage({id: 'Campaigns'})}
        fontIcon='bi-app-indicator'
      />
      <SidebarMenuItem
        to='/sequence'
        icon='/media/icons/sidebar/InvestorDatabaseIcon.svg'
        activeIcon='/media/icons/sidebar/InvestorDatabaseActiveIcon.svg'
        title={intl.formatMessage({id: 'Sequence'})}
        fontIcon='bi-layers'
      />

      <SidebarMenuItem
        to='/linkedin-accounts/'
        icon='/media/icons/sidebar/CompanyPageIcon.svg'
        activeIcon='/media/icons/sidebar/CompanyPageActiveIcon.svg'
        title='Linkedin Accounts'
        fontIcon='bi-layers'
      />

      <SidebarMenuItem
        to='/team'
        icon='/media/icons/sidebar/FounderMarketIcon.svg'
        activeIcon='/media/icons/sidebar/FounderMarketActiveIcon.svg'
        title={intl.formatMessage({id: 'Team'})}
        fontIcon='bi-layers'
      />
      <SidebarMenuItem
        to='/settings'
        icon='/media/icons/sidebar/SettingIcon.svg'
        activeIcon='/media/icons/sidebar/SettingActiveIcon.svg'
        title={intl.formatMessage({id: 'Settings'})}
        fontIcon='bi-layers'
      />
    </>
  )
}

export {SidebarMenuMain}
