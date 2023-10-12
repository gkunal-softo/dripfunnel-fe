import {useIntl} from 'react-intl'
import '../styles/_template.scss'
import {workflowAction} from '../core/models/_actionsDropdown'

const AddEndNodeDropdown = ({
  openFirstAddBtnBool,
  workflowId,
  isPositiveProp,
  workflowStepId,
  createWorkflowSteps,
  dropdownOptionsList,
  openAddActionBtn,
  openAddBtnBool,
}: {
  openFirstAddBtnBool?: boolean
  workflowId: number
  isPositiveProp: boolean | null
  workflowStepId: number | null
  createWorkflowSteps: (a: number, b: number | null, c: string, d: boolean | null) => void
  dropdownOptionsList: workflowAction[]
  openAddActionBtn: number | null
  openAddBtnBool: boolean | null
}) => {
  const {formatMessage} = useIntl()

  const handleOptionClick = (actionId: string) => {
    createWorkflowSteps(workflowId, workflowStepId, actionId, isPositiveProp)
  }
  return (
    <>
      {workflowStepId ? (
        openAddActionBtn === workflowStepId && openAddBtnBool === isPositiveProp ? (
          <div className='menu menu-sub menu-sub-dropdown data-room-option-dropdown show add-end-dropdown-style'>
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
        ) : null
      ) : openFirstAddBtnBool ? (
        <>
          <div className='menu menu-sub menu-sub-dropdown data-room-option-dropdown show add-end-dropdown-style'>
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
      ) : null}
    </>
  )
}

export {AddEndNodeDropdown}
