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
          <div className='px-7 py-3'>
            <div className='fs-5 text-dark fw-bolder'>{formatMessage({id: 'Actions'})}</div>
          </div>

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
        </div>
      ) : null}
    </>
  )
}
