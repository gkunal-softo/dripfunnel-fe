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
        to='/template'
        icon='/media/icons/sidebar/InvestorDatabaseIcon.svg'
        activeIcon='/media/icons/sidebar/InvestorDatabaseActiveIcon.svg'
        title={intl.formatMessage({id: 'Template'})}
        fontIcon='bi-layers'
      />

      <SidebarMenuItem
        to='/activity'
        icon='/media/icons/sidebar/InvestorDatabaseIcon.svg'
        activeIcon='/media/icons/sidebar/InvestorDatabaseActiveIcon.svg'
        title={intl.formatMessage({id: 'Activity'})}
        fontIcon='bi-layers'
      />
      <SidebarMenuItem
        to='/accounts'
        icon='/media/icons/sidebar/InvestorDatabaseIcon.svg'
        activeIcon='/media/icons/sidebar/InvestorDatabaseActiveIcon.svg'
        title={intl.formatMessage({id: 'Accounts'})}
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
