import React from 'react'
import {useIntl} from 'react-intl'
import {SelectInput} from '../../../widgets/components/Input/SelectInput'
import {timeZoneOptions} from '../../../profile/core/_constants'
import {Form, Formik} from 'formik'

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
                  <div className='d-md-flex col-md-12 flex-wrap w-100'>
                    <div className='col-12 row mx-0'>
                      <div className='col-9 mx-0 px-0'>
                        <SelectInput
                          label={formatMessage({id: 'Select Time Zone'})}
                          fieldName={'timezone'}
                          placeholder={formatMessage({id: 'Select the Time Zone'})}
                          formik={formik}
                          isStarRequired={true}
                          options={timeZoneOptions}
                          toolTipText={formatMessage({id: 'GLOBAL.TOOLTIP.LOCALE.TIME_ZONE'})}
                          margin='me-6'
                        />
                      </div>
                      <div className='col-4 ms-0 px-0 me-19'>
                        <label className='mb-3'>{formatMessage({id: 'Select Start Time*'})}</label>
                        <input
                          type='time'
                          name='expiryTime'
                          className='form-control flex-grow-1'
                          id='Expires-time'
                          placeholder='Select Time'
                          onBlur={formik.handleBlur}
                        />
                      </div>
                      <div className='col-4 mx-0 px-0'>
                        <label className='mb-3'>{formatMessage({id: 'Select End Time*'})}</label>
                        <input
                          type='time'
                          name='time'
                          className='form-control flex-grow-1'
                          id='Expires-time'
                          placeholder='Select Time'
                          onBlur={formik.handleBlur}
                        ></input>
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
