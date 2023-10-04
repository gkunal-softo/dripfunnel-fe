/* eslint-disable jsx-a11y/anchor-is-valid */
import {useIntl} from 'react-intl'
import '../styles/_template.scss'
import {getWorkflowActions, createWorkflowStep} from '../core/_requests'

import {useEffect, useState} from 'react'

import {toast} from 'react-toastify'
import {workflowAction} from '../core/models/_actionsDropdown'

const AddEndNodeDropdown = ({
  workflowId,
  getSingleWorkflowData,
  isPositiveProp,
  workflowStepId,
}: {
  workflowId: number
  getSingleWorkflowData?: (value: number) => void
  isPositiveProp: boolean | null
  workflowStepId: number | null
}) => {
  const {formatMessage} = useIntl()

  // useStates
  const [dropdownOptionsList, setDropdownOptionsList] = useState<workflowAction[]>([])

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

  const createWorkflowSteps = async (
    workflowId: number,
    workflowStepId: number | null,
    workflowActionId: string,
    isPositive: boolean | null
  ) => {
    try {
      const {
        data: {success, errors},
      } = await createWorkflowStep(workflowId, workflowStepId, workflowActionId, isPositive)
      if (success) {
        toast.success(formatMessage({id: 'Action added successfully'}))
        getSingleWorkflowData!(workflowId)
      } else {
        errors.forEach((error: string) => {
          toast.error(formatMessage({id: error}))
        })
      }
    } catch (err) {
      console.log(err)
    }
  }

  const handleOptionClick = (isBinary: boolean, actionId: string) => {
    createWorkflowSteps(workflowId, workflowStepId, actionId, isPositiveProp)
  }

  useEffect(() => {
    getAllWorkflowActions()
  }, [])

  return (
    <>
      <div className='menu menu-sub menu-sub-dropdown w-250px w-md-175px' data-kt-menu='true'>
        <div className='px-7 py-3'>
          <div className='fs-5 text-dark fw-bolder'>{formatMessage({id: 'Actions'})}</div>
        </div>

        <div className='separator border-gray-200'></div>

        {dropdownOptionsList?.map((option: workflowAction) => (
          <>
            <div
              className='option-padding'
              key={option?.workflowActionId}
              onClick={() => handleOptionClick(option?.isBinary, option?.workflowActionId)}
            >
              <p className='mb-0 text-dark'>{option.name}</p>
            </div>

            {dropdownOptionsList[dropdownOptionsList.length - 1].workflowActionId !==
              option.workflowActionId && <div className='separator border-gray-200'></div>}
          </>
        ))}
      </div>
    </>
  )
}

export {AddEndNodeDropdown}
