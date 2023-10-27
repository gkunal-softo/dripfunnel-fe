import {useIntl} from 'react-intl'
import {timezone, workingHour} from '../../core/_models'
import {TimePreferences} from '../createCampaignSteps/TimePreferences'
import {hoursOptions} from '../../core/_constants'
import {useEffect, useState} from 'react'
import {BasicButton} from '../../../widgets/components/UI/BasicButton'
import {updateWorkingHours} from '../../core/_requests'
import {toast} from 'react-toastify'

export const UpdateTimePreferences = ({
  campaignId,
  workingHour,
}: {
  campaignId: number | undefined
  workingHour: workingHour | undefined
}) => {
  const {formatMessage} = useIntl()
  const [defaultSelectedStartTime, setDefaultSelectedStartTime] = useState<string>(
    hoursOptions[9].id
  )
  const [defaultSelectedEndTime, setDefaultSelectedEndTime] = useState<string>(hoursOptions[18].id)
  const [isWeekendsInclude, setIsWeekendsInclude] = useState<boolean>(false)
  const [timezoneId, setTimezonId] = useState<number | undefined>(undefined)

  const updateWorkingHour = async () => {
    try {
      const {
        data: {success, errors, data},
      } = await updateWorkingHours(
        +workingHour?.workingHourId!,
        +defaultSelectedStartTime!,
        +defaultSelectedEndTime!,
        isWeekendsInclude,
        +timezoneId!
      )
      if (success) {
        toast.success(formatMessage({id: 'Time preferences updated successfully'}))
      } else {
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (error: any) {
      console.log(error)
    }
  }

  useEffect(() => {
    if (workingHour) {
      setTimezonId(workingHour?.timezone?.timezoneId)
      setDefaultSelectedStartTime(convertIntToTimeString(+workingHour?.startTime!))
      setDefaultSelectedEndTime(convertIntToTimeString(+workingHour?.endTime!))
      setIsWeekendsInclude(workingHour?.includeWeekEnds)
    }
  }, [workingHour])

  const convertIntToTimeString = (time: number) => {
    const option = hoursOptions.find((option) => option.id === time.toString())
    if (option) {
      return option.id
    }
    return ''
  }

  return (
    <>
      <div className='ps-md-8 p-8 locale-container mt-0'>
        <div className='font-size-20 fw-bold pb-4'>{formatMessage({id: 'Working hours'})}</div>
        <TimePreferences
          timezoneId={timezoneId}
          setTimezonId={setTimezonId}
          defaultSelectedStartTime={defaultSelectedStartTime}
          setDefaultSelectedStartTime={setDefaultSelectedStartTime}
          defaultSelectedEndTime={defaultSelectedEndTime}
          setDefaultSelectedEndTime={setDefaultSelectedEndTime}
          isWeekendsInclude={isWeekendsInclude}
          setIsWeekendsInclude={setIsWeekendsInclude}
          isCampaignDetails={true}
        />
        <div className='d-md-flex button-margin justify-content-end'>
          <div className='d-flex gap-6 justify-content-end w-75'>
            <BasicButton
              buttonText={formatMessage({id: 'Save Changes'})}
              height='40px'
              border='1px solid var(--orange-color)'
              color='var(--orange-color)'
              textColor='white'
              onClick={updateWorkingHour}
              hoverColor='var(--orange-hover-color)'
              minWidth={75}
            />
          </div>
        </div>
      </div>
    </>
  )
}
