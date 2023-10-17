import {useIntl} from 'react-intl'
import {timezone, workingHour} from '../../core/_models'
import {TimePreferences} from '../createCampaignSteps/TimePreferences'
import {hoursOptions} from '../../core/_constants'
import {useState} from 'react'
import {BasicButton} from '../../../widgets/components/UI/BasicButton'
import {updateWorkingHours} from '../../core/_requests'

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
