import {FC, Suspense, useEffect, useState} from 'react'
import {Route, Routes, Navigate} from 'react-router-dom'
import {MasterLayout} from '../../_metronic/layout/MasterLayout'
import TopBarProgress from 'react-topbar-progress-indicator'
import {DashboardWrapper} from '../pages/dashboard/DashboardWrapper'

import {getCSSVariableValue} from '../../_metronic/assets/ts/_utils'
import {WithChildren} from '../../_metronic/helpers'

import {useAuth} from '../modules/auth'
import {ToolbarWrapper} from '../../_metronic/layout/components/toolbar'
import {ErrorsPage} from '../modules/errors/ErrorsPage'
import {Activity} from '../modules/activity/components/Activity'
import {ActivityLog} from '../modules/activity/components/ActivityLog'


const PrivateRoutes = () => {
  const {currentUser, storeCompanyId, companyId, newCompany, setRole} = useAuth()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!companyId) {
      storeCompanyId(
        !!localStorage.getItem('companyId')
          ? parseInt(localStorage.getItem('companyId')!)
          : currentUser?.company[0]?.companyId
      )
    }
    if (currentUser) {
      setReady(true)
    }
  }, [currentUser, companyId]) // eslint-disable-line

  useEffect(() => {
    if (currentUser && companyId) {
      const findCompany = currentUser.company.find(
        (comp: {companyId: number}) => comp.companyId === companyId
      )
      if (findCompany) {
        setRole(findCompany?.roles?.user_role.roleId)
      }
    }
  }, [companyId, currentUser]) // eslint-disable-line
console.log({newCompany}, {companyId})
  return ready ? (
    <Routes>
      {/* Redirect to Dashboard after success login/registartion */}
      {true ? (
        <Route element={<MasterLayout />}>
          <Route index element={<Navigate to='/dashboard' />} />
          <Route path='dashboard' element={<DashboardWrapper />} />
          <Route
            path='settings'
            element={
              <SuspensedView>
                <ToolbarWrapper />
              </SuspensedView>
            }
          />
          <Route path='activity' element={<Activity />} />
          <Route path='activity-log' element={<ActivityLog />} />

          <Route path='*' element={<ErrorsPage />} />
        </Route>
      ) : (
        <>
          <Route index element={<Navigate to='/onboarding/' />} />
          <Route element={<MasterLayout />}></Route>
          <Route path='*' element={<ErrorsPage />} />
        </>
      )}
    </Routes>
  ) : null
}

const SuspensedView: FC<WithChildren> = ({children}) => {
  const baseColor = getCSSVariableValue('--kt-primary')
  TopBarProgress.config({
    barColors: {
      '0': baseColor,
    },
    barThickness: 1,
    shadowBlur: 5,
  })
  return <Suspense fallback={<TopBarProgress />}>{children}</Suspense>
}

export {PrivateRoutes}
