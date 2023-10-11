import React, {useEffect, useState} from 'react'
import {useIntl} from 'react-intl'
import {timeZoneOptions} from '../../../profile/core/_constants'
import {Form, Formik} from 'formik'
import '../../styles/_campaign.scss'
import {hoursOptions} from '../../core/_constants'
import {createWorkingHours, getAllTimezones} from '../../core/_requests'
import {timeZone} from '../../core/models/_timeZone'
import {ChangeEvent} from 'react'
import {useNavigate, useParams} from 'react-router-dom'
import {getLocation} from '../../../auth/core/_requests'
import {BasicButton} from '../../../widgets/components/UI/BasicButton'
import {CustomButton} from '../../../widgets/components/UI/CustomButton'
import {useTimeZone} from '../../../../hooks/useTimeZone'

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
  const [userTimeZone, setUserTimeZone] = useState<number>(0)
  const [timezoneOptions, setTimezoneOptions] = useState<timeZone[]>([])
  const [isWeekendsInclude, setIsWeekendsInclude] = useState<boolean>(false)
  const [timezoneId, setTimezonId] = useState<number | undefined>(undefined)

  const {campaignId} = useParams()

  const handleSelectChangeStartTime = (event: ChangeEvent<HTMLSelectElement>) => {
    setDefaultSelectedStartTime(event.target.value)
  }
  const handleSelectChangeEndTime = (event: ChangeEvent<HTMLSelectElement>) => {
    setDefaultSelectedEndTime(event.target.value)
  }

  const handleSelectTimeZone = (event: ChangeEvent<HTMLSelectElement>) => {
    setTimezonId(+event.target.value)
  }

  console.log(timezoneId, 'timezone')
  console.log(userTimeZone, ' userTime')

  const getAllTimeZones = async () => {
    try {
      const {
        data: {data},
      } = await getAllTimezones()
      setTimezoneOptions(data)
      // console.log(
      //   'filter ',
      //   data?.filter((obj: {gmtDiff: number}) => obj.gmtDiff === userTimeZone)[0]?.timezoneId
      // )
      setTimezonId(
        data?.filter((obj: {gmtDiff: number}) => obj.gmtDiff === userTimeZone)[0]?.timezoneId
      )
    } catch (err) {
      console.log(err)
    }
  }

  const getTimeZone = async () => {
    try {
      const {
        data: {
          data: {offset},
        },
      } = await getLocation()
      setUserTimeZone(offset)
      getAllTimeZones()
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    getTimeZone()
  }, [timezoneId])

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
                            timezoneId
                              ? timezoneOptions.filter(
                                  (obj: {timezoneId: number}) => obj.timezoneId === timezoneId
                                )[0]?.timezoneId
                              : timezoneOptions.filter(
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
                  <div className='d-md-flex justify-content-end button-margin me-10'>
                    <div className='d-grid mb-10 me-3 '>
                      <BasicButton
                        buttonText={formatMessage({id: 'Go Back'})}
                        onClick={prevStep}
                        height='44px'
                        border='1px solid #4776E6'
                        color='white'
                        textColor='#4776E6'
                        padding='12px 24px'
                      />
                    </div>
                    <CustomButton
                      isSubmitting={formik.isSubmitting}
                      isValid={formik.isValid}
                      buttonText={formatMessage({id: 'Save Changes'})}
                      width={2}
                      widthLoading={2}
                      margin={'me-3'}
                      height={44}
                    />
                    <div className='d-grid mb-10 me-3 '>
                      <BasicButton
                        buttonText={formatMessage({id: 'Discard'})}
                        height='44px'
                        border='1px solid #4776E6'
                        color='white'
                        textColor='#4776E6'
                        padding='12px 24px'
                      />
                    </div>
                  </div>
                </Form>
              )
            }}
          </Formik>
        </div>

        {/* <div className='d-flex flex-stack pt-10'>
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
        </div> */}
      </div>
    </>
  )
}
