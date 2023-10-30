import {useIntl} from 'react-intl'
import {getAllTimezones} from '../../core/_requests'
import {ChangeEvent, useEffect, useState} from 'react'
import {timeZone} from '../../core/models/_timeZone'
import {getLocation} from '../../../auth/core/_requests'
import {hoursOptions} from '../../core/_constants'
import {Spinner} from '../../../widgets/components/General/Spinner'
import {PageHeading} from '../../../template/components/PageHeading'
import {profileBreadCrumbs} from '../../../profile/core/_constants'
import '../../../campaign/styles/_campaign.scss'

export const TimePreferences = ({
  timezoneId,
  setTimezonId,
  defaultSelectedStartTime,
  setDefaultSelectedStartTime,
  defaultSelectedEndTime,
  setDefaultSelectedEndTime,
  isWeekendsInclude,
  setIsWeekendsInclude,
  isCampaignDetails,
}: {
  timezoneId: number | undefined
  setTimezonId: React.Dispatch<React.SetStateAction<number | undefined>>
  defaultSelectedStartTime: string
  setDefaultSelectedStartTime: React.Dispatch<React.SetStateAction<string>>
  defaultSelectedEndTime: string
  setDefaultSelectedEndTime: React.Dispatch<React.SetStateAction<string>>
  isWeekendsInclude: boolean
  setIsWeekendsInclude: React.Dispatch<React.SetStateAction<boolean>>
  isCampaignDetails: boolean
}) => {
  const {formatMessage} = useIntl()
  const [timezoneOptions, setTimezoneOptions] = useState<timeZone[]>([])
  const [userTimeZone, setUserTimeZone] = useState<number>(0)
  const [loader, setLoader] = useState<boolean>(false)

  const handleSelectChangeStartTime = (event: ChangeEvent<HTMLSelectElement>) => {
    setDefaultSelectedStartTime(event.target.value)
  }
  const handleSelectChangeEndTime = (event: ChangeEvent<HTMLSelectElement>) => {
    setDefaultSelectedEndTime(event.target.value)
  }

  const handleSelectTimeZone = (event: ChangeEvent<HTMLSelectElement>) => {
    setTimezonId(+event.target.value)
  }

  const getAllTimeZones = async () => {
    try {
      setLoader(true)
      const {
        data: {data},
      } = await getAllTimezones()
      setTimezoneOptions(data)
      if (timezoneId) {
        setTimezonId(timezoneId)
      } else {
        setTimezonId(
          data?.filter((obj: {gmtDiff: number}) => obj.gmtDiff === userTimeZone)[0]?.timezoneId
        )
      }
      setLoader(false)
    } catch (err) {
      setLoader(false)
      console.log(err)
    }
  }

  const getTimeZone = async () => {
    try {
      setLoader(true)
      const {
        data: {
          data: {offset},
        },
      } = await getLocation()
      setUserTimeZone(offset)
      getAllTimeZones()
    } catch (err) {
      setLoader(false)
      console.log(err)
    }
  }

  useEffect(() => {
    getTimeZone()
  }, [userTimeZone])

  return (
    <>
      {loader ? (
        <Spinner />
      ) : (
        <>
          {!isCampaignDetails && (
            <PageHeading
              title={formatMessage({id: 'Time preference setting'})}
              description={formatMessage({
                id: 'A campaign is a series of steps related to processing data. It is similar to the closely related concept of a business process.',
              })}
              tooltipText={formatMessage({id: 'GLOBAL.TOOLTIP.CAMPAIGNS.TIME'})}
              breadcrumbs={profileBreadCrumbs}
              breadcrumbTitle={
                formatMessage({id: 'Campaign'}) + ' - Test campaign - Time preference setting'
              }
            ></PageHeading>
          )}
          <div className={`${!isCampaignDetails ? 'mt-md-8' : ''} w-100`}>
            <div className=' w-100'>
              <div className=' mb-6'>
                <label className='col-lg-4 col-form-label required fw-bold font-size-14 font-weight-600'>
                  {formatMessage({id: 'TimeZone'})}
                </label>

                <div className='col-lg-8 fv-row'>
                  <select
                    className='form-select form-select-solid form-select-lg'
                    value={
                      timezoneId
                        ? timezoneOptions?.filter(
                            (obj: {timezoneId: number}) => obj.timezoneId === timezoneId
                          )[0]?.timezoneId
                        : timezoneOptions?.filter(
                            (obj: {gmtDiff: number}) => obj.gmtDiff === userTimeZone
                          )[0]?.timezoneId
                    }
                    onChange={handleSelectTimeZone}
                  >
                    <option value=''>{formatMessage({id: 'Select timezone...'})}</option>
                    {timezoneOptions?.map((timezone: timeZone) => (
                      <option key={timezone.timezoneId} value={timezone.timezoneId}>
                        {timezone.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className=' mb-6'>
                <div className='col-lg-8'>
                  <div className='row'>
                    <div className='col-lg-6 fv-row'>
                      <label className='col-lg-4 col-form-label required fw-bold font-size-14 font-weight-600'>
                        {formatMessage({id: 'Start Time'})}
                      </label>
                      <select
                        className='form-select form-select-solid form-select-lg'
                        value={defaultSelectedStartTime}
                        onChange={handleSelectChangeStartTime}
                      >
                        <option value=''>{formatMessage({id: 'Select start time...'})}</option>
                        {hoursOptions?.map((hours) => (
                          <option value={hours.id}>{hours.name}</option>
                        ))}
                      </select>
                    </div>

                    <div className='col-lg-6 fv-row'>
                      <label className='col-lg-4 col-form-label required fw-bold font-size-14 font-weight-600'>
                        {formatMessage({id: 'End Time'})}
                      </label>
                      <select
                        className='form-select form-select-solid form-select-lg'
                        value={defaultSelectedEndTime}
                        onChange={handleSelectChangeEndTime}
                      >
                        <option value=''>{formatMessage({id: 'Select end time...'})}</option>
                        {hoursOptions?.map((hours) => (
                          <option value={hours.id}>{hours.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>
              <div className=' mb-6'>
                <div className='col-lg-8'>
                  <div className='row'>
                    <div className='col-lg-6 fv-row d-flex gap-2'>
                      <input
                        className='form-check-input col-form-label mt-2 form-check-input custom-checkbox cursor-pointer'
                        type='checkbox'
                        onChange={(e) => setIsWeekendsInclude(e.target.checked)}
                        checked={isWeekendsInclude}
                      />
                      <label className='col-form-label required pt-3 font-size-14 font-weight-400equired'>
                        {formatMessage({id: 'Weekends'})}
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  )
}
