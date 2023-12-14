import React from 'react'
import {useIntl} from 'react-intl'
import '../styles/_template.scss'

export const VariablesMoreOption = ({
  isOpenVariables,
  appendVariableToPrimaryMsg,
}: {
  isOpenVariables: boolean
  appendVariableToPrimaryMsg: (value: string) => void
}) => {
  const {formatMessage} = useIntl()
  return (
    <>
      {isOpenVariables ? (
        <div className='menu menu-sub menu-sub-dropdown data-room-option-dropdown show more-variable-dropdown'>
          <div className='separator border-gray-200'></div>
          <div
            className='option-padding'
            onClick={() => appendVariableToPrimaryMsg(' %%number_of_connections%% ')}
          >
            <p className='mb-0 text-dark'>{formatMessage({id: 'Number of connections'})}</p>
          </div>
          <div className='separator border-gray-200'></div>
          <div
            className='option-padding'
            onClick={() => appendVariableToPrimaryMsg(' %%top_skill%% ')}
          >
            <p className='mb-0 text-dark'>{formatMessage({id: 'Top skill'})}</p>
          </div>
          <div className='separator border-gray-200'></div>
          <div className='disable-option-padding'>
            <p className='mb-0 text-dark'>
              <span className='coming-soon'>
                {formatMessage({id: 'Company followed by lead'})}&nbsp;
              </span>
              {formatMessage({id: '(Coming soon)'})}
            </p>
          </div>
          <div className='separator border-gray-200'></div>
          <div
            className='option-padding'
            onClick={() => appendVariableToPrimaryMsg(' %%mutual_connection%% ')}
          >
            <p className='mb-0 text-dark'>{formatMessage({id: 'Mutual Connection'})}</p>
          </div>
          <div className='separator border-gray-200'></div>
          <div className='option-padding'>
            <p
              className='mb-0 text-dark'
              onClick={() => appendVariableToPrimaryMsg(' %%university_name%% ')}
            >
              {formatMessage({id: 'University name'})}
            </p>
          </div>
          <div className='separator border-gray-200'></div>
          <div
            className='option-padding'
            onClick={() => appendVariableToPrimaryMsg(' %%profile_type%% ')}
          >
            <p className='mb-0 text-dark'>{formatMessage({id: 'Profile type(Free/Premium)'})}</p>
          </div>
          <div className='separator border-gray-200'></div>
          <div
            className='option-padding'
            onClick={() => appendVariableToPrimaryMsg(' %%time_in_current_role%% ')}
          >
            <p className='mb-0 text-dark'>{formatMessage({id: 'Time in current role'})}</p>
          </div>
          <div className='separator border-gray-200'></div>
          <div className='disable-option-padding'>
            <p className='mb-0 text-dark'>
              <span className='coming-soon'>{formatMessage({id: 'Company location'})}&nbsp;</span>
              {formatMessage({id: '(Coming soon)'})}
            </p>
          </div>
        </div>
      ) : null}
    </>
  )
}
