import {useIntl} from 'react-intl'
import {useState} from 'react'
import '../styles/_template.scss'
import {workflowAction} from '../core/models/_actionsDropdown'
import {toAbsoluteUrl} from '../../../../_metronic/helpers'

const AddEndNodeDropdown = ({
  openFirstAddBtnBool,
  workflowId,
  isPositiveProp,
  workflowStepId,
  createWorkflowSteps,
  dropdownOptionsList,
  openAddActionBtn,
  openAddBtnBool,
  setOpenAddBtnBool,
  setOpenFirstAddBtnBool,
}: {
  openFirstAddBtnBool?: boolean
  workflowId: number
  isPositiveProp: boolean | null
  workflowStepId: number | null
  createWorkflowSteps: (a: number, b: number | null, c: string, d: boolean | null) => void
  dropdownOptionsList: workflowAction[]
  openAddActionBtn: number | null
  openAddBtnBool: boolean | null
  setOpenAddBtnBool: (value: boolean | null) => void
  setOpenFirstAddBtnBool?: (value: boolean) => void
}) => {
  const {formatMessage} = useIntl()

  const handleOptionClick = (actionId: string) => {
    createWorkflowSteps(workflowId, workflowStepId, actionId, isPositiveProp)
  }
  const [isHovered, setIsHovered] = useState('')
  return (
    <>
      {workflowStepId ? (
        openAddActionBtn === workflowStepId && openAddBtnBool === isPositiveProp ? (
          <div className='menu menu-sub menu-sub-dropdown data-room-option-dropdown show add-end-dropdown-style'>
            <div className='d-flex justify-content-between px-5 py-3'>
              <div className='font-size-14 text-black fw-bold'>
                {formatMessage({id: 'Actions'})}
              </div>
              <div
                onClick={() => {
                  setOpenAddBtnBool(null)
                }}
              >
                <img
                  src={toAbsoluteUrl('/media/icons/duotune/general/close.svg')}
                  alt='close'
                  height='16px'
                  width='16px'
                  className='mt-1 cursor-pointer'
                />
              </div>
            </div>

            {dropdownOptionsList?.map((option: workflowAction) =>
              option.isBinary ? null : (
                <div
                  onMouseEnter={() => setIsHovered(option?.workflowActionId)}
                  onMouseLeave={() => setIsHovered('')}
                >
                  <div
                    className='option-padding'
                    key={option?.workflowActionId}
                    onClick={() => handleOptionClick(option?.workflowActionId)}
                  >
                    <p className='option-action mb-0'>
                      <img
                        src={
                          isHovered === option?.workflowActionId
                            ? option.imageOnHover
                            : option.image
                        }
                        width='16px'
                        height='16px'
                        alt='action-icon'
                        className='me-3'
                      />

                      {option.name}
                    </p>
                  </div>
                </div>
              )
            )}
            <div className='px-5 py-3'>
              <div className='font-size-14 text-black fw-bold'>
                {formatMessage({id: 'Conditions:'})}
              </div>
            </div>

            {dropdownOptionsList?.map((option: workflowAction) =>
              option.isBinary ? (
                <div
                  onMouseEnter={() => setIsHovered(option?.workflowActionId)}
                  onMouseLeave={() => setIsHovered('')}
                >
                  <div
                    className='option-padding'
                    key={option?.workflowActionId}
                    onClick={() => handleOptionClick(option?.workflowActionId)}
                  >
                    <p className='option-action mb-0'>
                      <img
                        src={
                          isHovered === option?.workflowActionId
                            ? option.imageOnHover
                            : option.image
                        }
                        width='16px'
                        height='16px'
                        alt='action-icon'
                        className='me-3'
                      />

                      {option.name}
                    </p>
                  </div>
                </div>
              ) : null
            )}
          </div>
        ) : null
      ) : openFirstAddBtnBool ? (
        <>
          <div className='menu menu-sub menu-sub-dropdown data-room-option-dropdown show add-end-dropdown-style'>
            <div className='d-flex justify-content-between px-5 py-3'>
              <div className='font-size-14 text-black fw-bold'>
                {formatMessage({id: 'Actions'})}
              </div>
              <div
                onClick={() => {
                  setOpenFirstAddBtnBool?.(false)
                }}
              >
                <img
                  src={toAbsoluteUrl('/media/icons/duotune/general/close.svg')}
                  alt='close'
                  height='16px'
                  width='16px'
                  className='mt-1 cursor-pointer'
                />
              </div>
            </div>

            {dropdownOptionsList?.map((option: workflowAction) =>
              option.isBinary ? null : (
                <div
                  onMouseEnter={() => setIsHovered(option?.workflowActionId)}
                  onMouseLeave={() => setIsHovered('')}
                >
                  <div
                    className='option-padding'
                    key={option?.workflowActionId}
                    onClick={() => handleOptionClick(option?.workflowActionId)}
                  >
                    <p className='option-action mb-0'>
                      <img
                        src={
                          isHovered === option?.workflowActionId
                            ? option.imageOnHover
                            : option.image
                        }
                        width='16px'
                        height='16px'
                        alt='action-icon'
                        className='me-3'
                      />
                      {option.name}
                    </p>
                  </div>
                </div>
              )
            )}
            <div className='px-5 py-3'>
              <div className='font-size-14 text-black fw-bold'>
                {formatMessage({id: 'Conditions:'})}
              </div>
            </div>

            {dropdownOptionsList?.map((option: workflowAction) =>
              option.isBinary ? (
                <div
                  onMouseEnter={() => setIsHovered(option?.workflowActionId)}
                  onMouseLeave={() => setIsHovered('')}
                >
                  <div
                    className='option-padding'
                    key={option?.workflowActionId}
                    onClick={() => handleOptionClick(option?.workflowActionId)}
                  >
                    <p className='option-action mb-0'>
                      <img
                        src={
                          isHovered === option?.workflowActionId
                            ? option.imageOnHover
                            : option.image
                        }
                        width='16px'
                        height='16px'
                        alt='action-icon'
                        className='me-3'
                      />

                      {option.name}
                    </p>
                  </div>
                </div>
              ) : null
            )}
          </div>
        </>
      ) : null}
    </>
  )
}

export {AddEndNodeDropdown}
