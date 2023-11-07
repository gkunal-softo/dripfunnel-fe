import {useIntl} from 'react-intl'
import React, {useState, useEffect} from 'react'
import '../styles/_template.scss'
import {workflowAction} from '../core/models/_actionsDropdown'
import {toAbsoluteUrl} from '../../../../_metronic/helpers'
import Offcanvas from 'react-bootstrap/Offcanvas'
const AddEndNodeDrawer = ({
  isDrawerOpen,
  setIsDrawerOpen,
  workflowId,
  isPositiveProp,
  workflowStepId,
  createWorkflowSteps,
  dropdownOptionsList,
}: {
  isDrawerOpen: boolean
  setIsDrawerOpen: (value: boolean) => void
  workflowId: number
  isPositiveProp: boolean | null
  workflowStepId: number | null
  createWorkflowSteps: (a: number, b: number | null, c: string, d: boolean | null) => void
  dropdownOptionsList: workflowAction[]
}) => {
  const {formatMessage} = useIntl()
  const handleOptionClick = (actionId: string) => {
    createWorkflowSteps(workflowId, workflowStepId, actionId, isPositiveProp)
    setIsDrawerOpen(false)
  }

  const [isHovered, setIsHovered] = useState('')
  const ref = React.useRef<HTMLDivElement>(null)
  return (
    <>
      <div ref={ref}>
        <Offcanvas
          show={isDrawerOpen}
          onHide={() => {
            setIsDrawerOpen(false)
          }}
          placement='end'
          className='upload-options-drawer-wrapper'
          container={ref.current}
        >
          <Offcanvas.Body className='p-2'>
            <div className='d-flex justify-content-between px-5 py-3'>
              <div className='font-size-14 text-black fw-bold'>
                {formatMessage({id: 'Actions'})}
              </div>
              <div
                onClick={() => {
                  setIsDrawerOpen(false)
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
          </Offcanvas.Body>
        </Offcanvas>
      </div>
    </>
  )
}

export default AddEndNodeDrawer
