import React from 'react'
import {useIntl} from 'react-intl'
import {timeZoneOptions} from '../../../profile/core/_constants'
import {Form, Formik} from 'formik'
import '../../styles/_campaign.scss'

export const SelectTimePreferences = () => {
  const {formatMessage} = useIntl()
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
            onSubmit={() => console.log('jhdv')}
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
                          {...formik.getFieldProps('country')}
                        >
                          <option value=''>{formatMessage({id: 'Select timezone...'})}</option>
                          {timeZoneOptions.map((timezone) => (
                            <option value={timezone.value}>{timezone.name}</option>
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
                            <input
                              type='time'
                              className='form-control form-control-lg form-control-solid mb-3 mb-lg-0'
                            />
                          </div>

                          <div className='col-lg-6 fv-row'>
                            <label className='col-lg-4 col-form-label required'>
                              {formatMessage({id: 'End Time'})}
                            </label>
                            <input
                              type='time'
                              className='form-control form-control-lg form-control-solid'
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
      </div>
    </>
  )
}
