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
import {OnboardingPage} from '../modules/onboarding/views/OnboardingPage'
import LeadsRoutes from '../modules/leads/LeadsRoutes'
import CampaignRoutes from '../modules/campaign/CampaignRoutes'
import TemplateRoutes from '../modules/template/TemplateRoutes'
import {LoadingPage} from '../modules/onboarding/components/LoadingPage'
import {
  checkChallenge,
  getLinkedinMessage,
  postLinkedinMessage,
} from '../modules/onboarding/core/_requests'
import {toast} from 'react-toastify'
const PrivateRoutes = () => {
  const {currentUser} = useAuth()
  const getMessage = async () => {
    try {
      const {
        data: {data, success, errors},
      } = await getLinkedinMessage()
      if (success) {
        if (data.linkedInError != null) {
          toast.error(data.linkedInError)
          await postLinkedinMessage()
        }
      }
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    const intervalId = setInterval(async () => {
      await getMessage()
    }, 5000)
    return () => {
      clearInterval(intervalId)
    }
  }, [])

  return (
    <>
      {currentUser ? (
        <Routes>
          {/* Redirect to Dashboard after success login/registartion */}
          {currentUser?.plan ? (
            <Route element={<MasterLayout />}>
              <Route index element={<Navigate to='/campaigns' />} />
              <Route path='campaigns/*' element={<CampaignRoutes />} />
              <Route path='workflow/*' element={<TemplateRoutes />} />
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
              <Route path='activity' element={<Activity />} />
              <Route path='leads/*' element={<LeadsRoutes />} />
              <Route path='*' element={<ErrorsPage />} />
            </Route>
          ) : (
            <>
              <Route index element={<Navigate to='/onboarding/' />} />
              <Route path='/onboarding' element={<OnboardingPage />} />
              <Route element={<MasterLayout />}>
                <Route path='/campaigns' element={<LoadingPage />} />
              </Route>

              <Route path='*' element={<ErrorsPage />} />
            </>
          )}
        </Routes>
      ) : null}
    </>
  )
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
