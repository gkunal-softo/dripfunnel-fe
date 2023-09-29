/* eslint-disable jsx-a11y/anchor-is-valid */
import {useIntl} from 'react-intl'
import '../styles/_template.scss'
import {getWorkflowActions} from '../core/_requests'

import {useEffect, useState} from 'react'

import {toast} from 'react-toastify'

const AddEndNodeDropdown = () => {
  const {formatMessage} = useIntl()

  // useStates
  const [dropdownOptionsList, setDropdownOptionsList] = useState<any>([])

  const getAllWorkflowActions = async () => {
    try {
      const {
        data: {data, success, errors},
      } = await getWorkflowActions()

      if (success) {
        setDropdownOptionsList(data)
      } else {
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    getAllWorkflowActions()
  }, [])

  return (
    <>
      <div className='menu menu-sub menu-sub-dropdown w-250px w-md-300px' data-kt-menu='true'>
        <div className='px-7 py-5'>
          <div className='fs-5 text-dark fw-bolder'>{formatMessage({id: 'Actions'})}</div>
        </div>

        <div className='separator border-gray-200'></div>

        {dropdownOptionsList.map((option: any) => (
          <>
            <div className='option-padding' key={option.id}>
              <p className='mb-0 text-dark'>{option.name}</p>
            </div>

            {!option[dropdownOptionsList.length - 1] && (
              <div className='separator border-gray-200'></div>
            )}
          </>
        ))}
      </div>
    </>
  )
}

export {AddEndNodeDropdown}
