/* eslint-disable jsx-a11y/anchor-is-valid */
import {useIntl} from 'react-intl'
import '../styles/_template.scss'
import {workflowAction} from '../core/models/_actionsDropdown'

const AddEndNodeDropdown = ({
  workflowId,
  isPositiveProp,
  workflowStepId,
  createWorkflowSteps,
  dropdownOptionsList,
}: {
  workflowId: number
  isPositiveProp: boolean | null
  workflowStepId: number | null
  createWorkflowSteps: (a: number, b: number | null, c: string, d: boolean | null) => void
  dropdownOptionsList: workflowAction[]
}) => {
  const {formatMessage} = useIntl()

  const handleOptionClick = (actionId: string) => {
    createWorkflowSteps(workflowId, workflowStepId, actionId, isPositiveProp)
  }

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
              onClick={() => handleOptionClick(option?.workflowActionId)}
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
