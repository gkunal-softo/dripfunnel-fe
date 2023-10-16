import {useIntl} from 'react-intl'
import {timezone} from '../../core/_models'
import {TimePreferences} from '../createCampaignSteps/TimePreferences'
import {hoursOptions} from '../../core/_constants'
import {useState} from 'react'
import {useParams} from 'react-router-dom'
import {BasicButton} from '../../../widgets/components/UI/BasicButton'

export const UpdateTimePreferences = ({
  workingHourIdValue,
  startTimeValue,
  endTimeValue,
  timezoneValue,
  includeWeekEndsValue,
}: {
  workingHourIdValue: number | undefined
  startTimeValue: number | undefined
  endTimeValue: number | undefined
  timezoneValue: timezone | undefined
  includeWeekEndsValue: boolean | undefined
}) => {
  const {formatMessage} = useIntl()
  const [defaultSelectedStartTime, setDefaultSelectedStartTime] = useState<string>(
    hoursOptions[9].id
  )
  const [defaultSelectedEndTime, setDefaultSelectedEndTime] = useState<string>(hoursOptions[18].id)
  const [isWeekendsInclude, setIsWeekendsInclude] = useState<boolean>(false)
  const [timezoneId, setTimezonId] = useState<number | undefined>(undefined)

  const updateWorkingHour = () => {}

  return (
    <>
      <div className='mx-1 ps-md-8 ps-4 pt-8 locale-container mt-0'>
        <TimePreferences
          timezoneId={timezoneId}
          setTimezonId={setTimezonId}
          defaultSelectedStartTime={defaultSelectedStartTime}
          setDefaultSelectedStartTime={setDefaultSelectedStartTime}
          defaultSelectedEndTime={defaultSelectedEndTime}
          setDefaultSelectedEndTime={setDefaultSelectedEndTime}
          isWeekendsInclude={isWeekendsInclude}
          setIsWeekendsInclude={setIsWeekendsInclude}
        />
        <div className='d-md-flex button-margin me-10'>
          <div className='d-flex gap-6 justify-content-end w-75'>
            <BasicButton
              buttonText={formatMessage({id: 'Save Changes'})}
              onClick={updateWorkingHour}
              height='44px'
              border='1px solid #ff8f55'
              color='#ff8f55'
              textColor='white'
              padding='12px 24px'
            />
          </div>
        </div>
      </div>
    </>
  )
}
