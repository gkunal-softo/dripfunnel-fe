import React, {useEffect, useState} from 'react'
import {useIntl} from 'react-intl'
import {timeZoneOptions} from '../../../profile/core/_constants'
import {Form, Formik} from 'formik'
import '../../styles/_campaign.scss'
import {hoursOptions} from '../../core/_constants'
import {createWorkingHours, getAllTimezones} from '../../core/_requests'
import {timeZone} from '../../core/models/_timeZone'
import {ChangeEvent} from 'react'
import {useParams} from 'react-router-dom'
import {getLocation} from '../../../auth/core/_requests'
import {BasicButton} from '../../../widgets/components/UI/BasicButton'
import {toast} from 'react-toastify'
import {Spinner} from '../../../widgets/components/General/Spinner'
import {TimePreferences} from './TimePreferences'

export const SelectTimePreferences = ({
  prevStep,
  submitStep,
  setIsApiCalled,
}: {
  prevStep: any
  submitStep: any
  setIsApiCalled: any
}) => {
  const {formatMessage} = useIntl()
  // useStates
  const [defaultSelectedStartTime, setDefaultSelectedStartTime] = useState<string>(
    hoursOptions[9].id
  )
  const [defaultSelectedEndTime, setDefaultSelectedEndTime] = useState<string>(hoursOptions[18].id)
  const [isWeekendsInclude, setIsWeekendsInclude] = useState<boolean>(false)
  const [timezoneId, setTimezonId] = useState<number | undefined>(undefined)
  const {campaignId} = useParams()

  const createWorkingHour = async () => {
    try {
      if (campaignId) {
        const campaignIdAsNumber = parseInt(campaignId, 10)
        const {
          data: {data, success, errors},
        } = await createWorkingHours(
          defaultSelectedStartTime,
          defaultSelectedEndTime,
          isWeekendsInclude,
          timezoneId,
          campaignIdAsNumber
        )
        if (success) {
          setIsApiCalled(true)
          submitStep()
          toast.success(formatMessage({id: 'Time Selected successfully'}))
        } else {
          errors.forEach((error: string) => {
            toast.error(formatMessage({id: error}))
          })
        }
      }
    } catch (error: any) {
      console.log(error)
    }
  }

  return (
    <>
      <div className='mx-1 ps-md-8 ps-4 pt-8 locale-container mt-0'>
        <div className='fs-6 fw-semibold pb-4'>
          {formatMessage({id: 'Time Preferences Settings'})}
        </div>
        <TimePreferences
          timezoneId={timezoneId}
          setTimezonId={setTimezonId}
          defaultSelectedStartTime={defaultSelectedStartTime}
          setDefaultSelectedStartTime={setDefaultSelectedStartTime}
          defaultSelectedEndTime={defaultSelectedEndTime}
          setDefaultSelectedEndTime={setDefaultSelectedEndTime}
          isWeekendsInclude={isWeekendsInclude}
          setIsWeekendsInclude={setIsWeekendsInclude}
          isCampaignDetails={false}
        />

        <div className='d-md-flex justify-content-end button-margin me-10 mt-20 min-vh-50'>
          <div className='d-flex gap-6 justify-content-end w-100 mt-20'>
            <BasicButton
              buttonText={formatMessage({id: 'Go Back'})}
              onClick={prevStep}
              height='40px'
              border='1px solid #ff8f55'
              color='white'
              textColor='#ff8f55'
              padding='12px 24px'
              minWidth={52}
            />

            <BasicButton
              buttonText={formatMessage({id: 'Cancel'})}
              height='40px'
              border='1px solid #ff8f55'
              color='white'
              textColor='#ff8f55'
              padding='12px 24px'
              minWidth={52}
            />

            <BasicButton
              buttonText={formatMessage({id: 'Save'})}
              onClick={createWorkingHour}
              height='40px'
              border='1px solid var(--orange-color)'
              color='var(--orange-color)'
              textColor='white'
              minWidth={52}
              hoverColor='var(--orange-hover-color)'
            />
          </div>
        </div>
      </div>
    </>
  )
}
