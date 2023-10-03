import {FC, Suspense, useEffect, useState} from 'react'
import {Route, Routes, Navigate} from 'react-router-dom'
import {MasterLayout} from '../../_metronic/layout/MasterLayout'
import TopBarProgress from 'react-topbar-progress-indicator'
import {getCSSVariableValue} from '../../_metronic/assets/ts/_utils'
import {WithChildren} from '../../_metronic/helpers'

import {useAuth} from '../modules/auth'
import {ToolbarWrapper} from '../../_metronic/layout/components/toolbar'
import {ErrorsPage} from '../modules/errors/ErrorsPage'
import {Activity} from '../modules/activity/components/Activity'
import {ActivityLog} from '../modules/activity/components/ActivityLog'
import {Template} from '../modules/template/components/Template'
import TreeDiagram from '../modules/template/components/TreeStructure'

import {OnboardingPage} from '../modules/onboarding/views/OnboardingPage'
import LeadsRoutes from '../modules/leads/LeadsRoutes'
import CampaignRoutes from '../modules/campaign/CampaignRoutes'
const PrivateRoutes = () => {
  const {currentUser, newTeam, teamId} = useAuth()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (currentUser) {
      setReady(true)
    }
  }, [currentUser]) // eslint-disable-line
  return ready ? (
    <Routes>
      {/* Redirect to Dashboard after success login/registartion */}
      {newTeam ?? teamId ? (
        <Route element={<MasterLayout />}>
          <Route path='campaigns/*' element={<CampaignRoutes />} />
          <Route
            path='settings'
            element={
              <SuspensedView>
                <ToolbarWrapper />
              </SuspensedView>
            }
          />
          <Route path='activity-control' element={<Activity />} />
          <Route path='activity-log' element={<ActivityLog />} />
          <Route path='template' element={<Template />} />

          <Route path='activity' element={<Activity />} />
          <Route path='leads/*' element={<LeadsRoutes />} />
          <Route path='tree' element={<TreeDiagram />} />
          <Route path='*' element={<ErrorsPage />} />
        </Route>
      ) : (
        <>
          <Route index element={<Navigate to='/onboarding/' />} />
          <Route path='/onboarding' element={<OnboardingPage />} />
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
