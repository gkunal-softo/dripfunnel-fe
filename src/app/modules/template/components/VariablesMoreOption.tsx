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
          <div className='option-padding' onClick={() => appendVariableToPrimaryMsg(' %%city%% ')}>
            <p className='mb-0 text-dark'>{formatMessage({id: 'City'})}</p>
          </div>
          <div className='separator border-gray-200'></div>
          <div
            className='option-padding'
            onClick={() => appendVariableToPrimaryMsg(' %%industry%% ')}
          >
            <p className='mb-0 text-dark'>{formatMessage({id: 'Industry'})}</p>
          </div>
          <div className='separator border-gray-200'></div>
          <div className='disable-option-padding'>
            <p className='mb-0 text-dark'>
              <span className='coming-soon'>
                {formatMessage({id: 'Number of connections'})}&nbsp;
              </span>
              {formatMessage({id: '(Coming soon)'})}
            </p>
          </div>
          <div className='separator border-gray-200'></div>
          <div className='disable-option-padding'>
            <p className='mb-0 text-dark'>
              <span className='coming-soon'>{formatMessage({id: 'Top skill'})}&nbsp;</span>
              {formatMessage({id: '(Coming soon)'})}
            </p>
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
          <div className='disable-option-padding'>
            <p className='mb-0 text-dark'>
              <span className='coming-soon'>{formatMessage({id: 'Mutual Connection'})}&nbsp;</span>
              {formatMessage({id: '(Coming soon)'})}
            </p>
          </div>
          <div className='separator border-gray-200'></div>
          <div className='disable-option-padding'>
            <p className='mb-0 text-dark'>
              <span className='coming-soon'>{formatMessage({id: 'University name'})}&nbsp;</span>
              {formatMessage({id: '(Coming soon)'})}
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
          <div className='disable-option-padding'>
            <p className='mb-0 text-dark'>
              <span className='coming-soon'>
                {formatMessage({id: 'Time in current role'})}&nbsp;
              </span>
              {formatMessage({id: '(Coming soon)'})}
            </p>
          </div>
          <div className='separator border-gray-200'></div>
          <div className='disable-option-padding'>
            <p className='mb-0 text-dark'>
              <span className='coming-soon'>{formatMessage({id: 'Company location'})}&nbsp;</span>
              {formatMessage({id: '(Coming soon)'})}
            </p>
          </div>
          <div className='separator border-gray-200'></div>
          <div className='disable-option-padding'>
            <p className='mb-0 text-dark'>
              <span className='coming-soon'>
                {formatMessage({id: 'Number of company employees (Coming soon)'})}&nbsp;
              </span>
              {formatMessage({id: '(Coming soon)'})}
            </p>
          </div>
          <div className='separator border-gray-200'></div>
          <div className='disable-option-padding'>
            <p className='mb-0 text-dark'>
              <span>{formatMessage({id: 'Number of company followers'})}&nbsp;</span>
              {formatMessage({id: '(Coming soon)'})}
            </p>
          </div>
        </div>
      ) : null}
    </>
  )
}
