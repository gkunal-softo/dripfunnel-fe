import React, {useEffect, useState} from 'react'
import {useIntl} from 'react-intl'
import {timeZoneOptions} from '../../../profile/core/_constants'
import {Form, Formik} from 'formik'
import '../../styles/_campaign.scss'
import {hoursOptions} from '../../core/_constants'
import {getLocation} from '../../../onboarding/core/_requests'
import {createWorkingHours, getAllTimezones} from '../../core/_requests'
import {timeZone} from '../../core/models/_timeZone'
import {ChangeEvent} from 'react'
import {useNavigate} from 'react-router-dom'

export const SelectTimePreferences = ({prevStep, submitStep}: {prevStep: any; submitStep: any}) => {
  const {formatMessage} = useIntl()
  const navigate = useNavigate()

  // useStates
  const [defaultSelectedStartTime, setDefaultSelectedStartTime] = useState<string>(
    hoursOptions[9].id
  )
  const [defaultSelectedEndTime, setDefaultSelectedEndTime] = useState<string>(hoursOptions[18].id)
  const [userTimeZone, setUserTimeZone] = useState<number>(0)
  const [timezoneOptions, setTimezoneOptions] = useState<timeZone[]>([])
  const [isWeekendsInclude, setIsWeekendsInclude] = useState<boolean>(false)
  const [timezoneId, setTimezonId] = useState<number>(75)
  const [campaignId, setCampaignId] = useState<number>(1)

  const handleSelectChangeStartTime = (event: ChangeEvent<HTMLSelectElement>) => {
    console.log(event.target.value, ' start date')
    setDefaultSelectedStartTime(event.target.value)
  }
  const handleSelectChangeEndTime = (event: ChangeEvent<HTMLSelectElement>) => {
    console.log(event.target.value, ' end date')
    setDefaultSelectedEndTime(event.target.value)
  }

  // const getAllTimeZones = async () => {
  //   try {
  //     const {
  //       data: {data},
  //     } = await getAllTimezones()
  //     setTimezoneOptions(data)
  //   } catch (err) {
  //     console.log(err)
  //   }
  // }

  // const getTimeZone = async () => {
  //   try {
  //     const {
  //       data: {time_zone},
  //     } = await getLocation()
  //     setUserTimeZone(time_zone.gmt_offset / 3600)
  //     getAllTimeZones()
  //   } catch (err) {
  //     console.log(err)
  //   }
  // }
  // useEffect(() => {
  //   getTimeZone()
  // }, [])

  const createWorkingHour = async () => {
    try {
      console.log('start: ', defaultSelectedStartTime, ' endtime: ', defaultSelectedEndTime)
      // const {
      //   data: {data, success, errors},
      // } = await createWorkingHours(defaultSelectedStartTime,defaultSelectedEndTime,isWeekendsInclude,timezoneId,campaignId)
      // if(success){
      //   submitStep()
      // }
      submitStep()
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
        <div className='mt-md-8  w-100'>
          <Formik
            initialValues={() => console.log('jhdv')}
            // validationSchema={}
            onSubmit={createWorkingHour}
          >
            {(formik) => {
              return (
                <Form>
                  <div className=' w-100'>
                    <div className=' mb-6'>
                      <label className='col-lg-4 col-form-label required'>
                        {formatMessage({id: 'TimeZone'})}
                      </label>

                      <div className='col-lg-8 fv-row'>
                        <select
                          className='form-select form-select-solid form-select-lg'
                          value={
                            timezoneOptions.filter(
                              (obj: {gmtDiff: number}) => obj.gmtDiff === userTimeZone
                            )[0]?.gmtDiff
                          }
                        >
                          <option value=''>{formatMessage({id: 'Select timezone...'})}</option>
                          {timezoneOptions?.map((timezone: timeZone) => (
                            <option key={timezone.timezoneId} value={timezone.gmtDiff}>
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
                            <label className='col-lg-4 col-form-label required'>
                              {formatMessage({id: 'Start Time'})}
                            </label>
                            <select
                              className='form-select form-select-solid form-select-lg'
                              value={defaultSelectedStartTime}
                              onChange={handleSelectChangeStartTime}
                            >
                              <option value=''>
                                {formatMessage({id: 'Select start time...'})}
                              </option>
                              {hoursOptions.map((hours) => (
                                <option value={hours.id}>{hours.name}</option>
                              ))}
                            </select>
                          </div>

                          <div className='col-lg-6 fv-row'>
                            <label className='col-lg-4 col-form-label required'>
                              {formatMessage({id: 'End Time'})}
                            </label>
                            <select
                              className='form-select form-select-solid form-select-lg'
                              value={defaultSelectedEndTime}
                              onChange={handleSelectChangeEndTime}
                            >
                              <option value=''>{formatMessage({id: 'Select end time...'})}</option>
                              {hoursOptions.map((hours) => (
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
                            <label className='col-form-label required'>
                              {formatMessage({id: 'Weekends'})}
                            </label>
                            <input
                              className='form-check-input col-form-label mt-2'
                              type='checkbox'
                              value={isWeekendsInclude ? '1' : '0'}
                              onChange={(e) => setIsWeekendsInclude(e.target.checked)}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Form>
              )
            }}
          </Formik>
        </div>

        <div className='d-flex flex-stack pt-10'>
          <div className='d-flex gap-6 justify-content-end w-100'>
            <button
              type='button'
              className='btn btn-lg btn-light me-3 w-md-auto w-50 border font-size-13 font-weight-400'
              // data-kt-stepper-action='previous'
              onClick={prevStep}
            >
              {formatMessage({id: 'Go Back'})}
            </button>

            <button
              type='button'
              className='btn btn-primary text-white fw-bold w-md-auto w-50 font-size-13 font-weight-400'
              onClick={submitStep}
            >
              {formatMessage({id: 'Save changes'})}
            </button>
            <button
              type='button'
              className='border border-primary btn text-primary w-md-auto w-50 font-size-13 font-weight-400'
              onClick={() => navigate('/updates/templates')}
            >
              {formatMessage({id: 'Discard'})}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
