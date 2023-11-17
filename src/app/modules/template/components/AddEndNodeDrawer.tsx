import {useIntl} from 'react-intl'
import React, {useState, useEffect} from 'react'
import '../styles/_template.scss'
import {workflowAction} from '../core/models/_actionsDropdown'
import {toAbsoluteUrl} from '../../../../_metronic/helpers'
import Offcanvas from 'react-bootstrap/Offcanvas'
import {ToolTipUI} from '../../widgets/components/UI/ToolTipUI'
import {OverlayTrigger} from 'react-bootstrap'
import {Tooltip} from 'react-bootstrap'
const AddEndNodeDrawer = ({
  isDrawerOpen,
  setIsDrawerOpen,
  workflowId,
  isPositiveProp,
  workflowStepId,
  createWorkflowSteps,
  dropdownOptionsList,
  notAllowedActionIds,
}: {
  isDrawerOpen: boolean
  setIsDrawerOpen: (value: boolean) => void
  workflowId: number
  isPositiveProp: boolean | null
  workflowStepId: number | null
  createWorkflowSteps: (a: number, b: number | null, c: string, d: boolean | null) => void
  dropdownOptionsList: workflowAction[]
  notAllowedActionIds: string[]
}) => {
  const {formatMessage} = useIntl()
  const handleOptionClick = (actionId: string) => {
    createWorkflowSteps(workflowId, workflowStepId, actionId, isPositiveProp)
    setIsDrawerOpen(false)
  }

  const [isHovered, setIsHovered] = useState('')
  const ref = React.useRef<HTMLDivElement>(null)
  const tooltipRef = React.useRef<HTMLDivElement>(null)

  const newOptionsDataArray = dropdownOptionsList.map((item) => ({
    ...item,
    isDisable: notAllowedActionIds?.includes(item.workflowActionId),
  }))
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
          <Offcanvas.Header className='pb-0'>
            <Offcanvas.Title className='text-center text-black px-5 py-3'>
              {' '}
              <div className='d-flex justify-content-center align-items-center'>
                <div className='font-size-20 fw-bold'>{formatMessage({id: 'Add Actions'})}</div>
                <ToolTipUI
                  tooltipText={formatMessage({
                    id: 'Add actions to the workflow',
                  })}
                />
              </div>
              <div className='font-size-14 fw-normal'>
                {formatMessage({id: 'You can choose any action which are active.'})}
              </div>
            </Offcanvas.Title>
            <div
              onClick={() => {
                setIsDrawerOpen(false)
              }}
              className='position-absolute top-0 end-0 mt-3 me-5 cursor-pointer'
            >
              <img
                src={toAbsoluteUrl('/media/icons/duotune/general/close.svg')}
                alt='close'
                height='16px'
                width='16px'
                className='mt-1 cursor-pointer'
              />
            </div>
          </Offcanvas.Header>
          <Offcanvas.Body className='text-center p-2 pb-6'>
            {newOptionsDataArray?.map((option: workflowAction) =>
              option.type === 'CONDITION' ? null : option.isDisable ? (
                <>
                  <div className='d-flex justify-content-center align-items-center'>
                    <div className='new-option-padding-two p-4 my-2' key={option?.workflowActionId}>
                      <div className='option-action mb-0 d-flex align-items-center'>
                        <img
                          src={option.imageOnSteps}
                          width='16px'
                          height='16px'
                          alt='action-icon'
                          className='me-3'
                        />

                        {option.name}
                        <div ref={tooltipRef} className='new-tooltip'>
                          <OverlayTrigger
                            placement='bottom'
                            overlay={
                              <Tooltip id='tooltip'>
                                <p>
                                  {option.description
                                    ? option.description
                                    : formatMessage({
                                        id: 'The profile will be viewed every 72 hours',
                                      })}
                                </p>
                              </Tooltip>
                            }
                            container={tooltipRef.current}
                          >
                            <img
                              src={
                                isHovered === option?.workflowActionId
                                  ? toAbsoluteUrl('/media/icons/duotune/general/tooltipOrange.svg')
                                  : toAbsoluteUrl('/media/icons/duotune/general/tooltipWhite.svg')
                              }
                              alt='Tooltip'
                              className='text-secondary ms-1'
                              width='18px'
                              height='18px'
                            />
                          </OverlayTrigger>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className='d-flex justify-content-center align-items-center'>
                  <div
                    className='new-option-padding p-4 my-2'
                    key={option?.workflowActionId}
                    onClick={() => handleOptionClick(option?.workflowActionId)}
                    onMouseEnter={() => setIsHovered(option?.workflowActionId)}
                    onMouseLeave={() => setIsHovered('')}
                  >
                    <div className='option-action mb-0 d-flex align-items-center'>
                      <img
                        src={
                          isHovered === option?.workflowActionId
                            ? option.imageOnHover
                            : option.imageOnSteps
                        }
                        width='16px'
                        height='16px'
                        alt='action-icon'
                        className='me-3'
                      />

                      {option.name}
                      <div ref={tooltipRef} className='new-tooltip'>
                        <OverlayTrigger
                          placement='bottom'
                          overlay={
                            <Tooltip id='tooltip'>
                              <p>
                                {option.description
                                  ? option.description
                                  : formatMessage({
                                      id: 'The profile will be viewed every 72 hours',
                                    })}
                              </p>
                            </Tooltip>
                          }
                          container={tooltipRef.current}
                        >
                          <img
                            src={
                              isHovered === option?.workflowActionId
                                ? toAbsoluteUrl('/media/icons/duotune/general/tooltipOrange.svg')
                                : toAbsoluteUrl('/media/icons/duotune/general/tooltipWhite.svg')
                            }
                            alt='Tooltip'
                            className='text-secondary ms-1'
                            width='18px'
                            height='18px'
                          />
                        </OverlayTrigger>
                      </div>
                    </div>
                  </div>
                </div>
              )
            )}
            <div className='px-5 py-4'>
              <div className='font-size-16 text-black fw-bold'>
                {formatMessage({id: 'Conditions:'})}
              </div>
            </div>

            {newOptionsDataArray?.map((option: workflowAction) =>
              option.type === 'CONDITION' ? (
                option.isDisable ? (
                  <>
                    <div className='d-flex justify-content-center align-items-center'>
                      <div
                        className='new-option-padding-two p-4 my-2'
                        key={option?.workflowActionId}
                        // onClick={() => handleOptionClick(option?.workflowActionId)}
                        // onMouseEnter={() => setIsHovered(option?.workflowActionId)}
                        // onMouseLeave={() => setIsHovered('')}
                      >
                        <div className='option-action mb-0 d-flex align-items-center'>
                          <img
                            src={
                              // isHovered === option?.workflowActionId
                              //   ? option.imageOnHover
                              //   :
                              option.imageOnSteps
                            }
                            width='16px'
                            height='16px'
                            alt='action-icon'
                            className='me-3'
                          />

                          {option.name}
                          <div ref={tooltipRef} className='new-tooltip'>
                            <OverlayTrigger
                              placement='bottom'
                              overlay={
                                <Tooltip id='tooltip'>
                                  <p>
                                    {option.description
                                      ? option.description
                                      : formatMessage({
                                          id: 'The profile will be viewed every 72 hours',
                                        })}
                                  </p>
                                </Tooltip>
                              }
                              container={tooltipRef.current}
                            >
                              <img
                                src={
                                  isHovered === option?.workflowActionId
                                    ? toAbsoluteUrl(
                                        '/media/icons/duotune/general/tooltipOrange.svg'
                                      )
                                    : toAbsoluteUrl('/media/icons/duotune/general/tooltipWhite.svg')
                                }
                                alt='Tooltip'
                                className='text-secondary ms-1'
                                width='18px'
                                height='18px'
                              />
                            </OverlayTrigger>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className='d-flex justify-content-center align-items-center'>
                    <div
                      className='new-option-padding p-4 my-2'
                      key={option?.workflowActionId}
                      onClick={() => handleOptionClick(option?.workflowActionId)}
                      onMouseEnter={() => setIsHovered(option?.workflowActionId)}
                      onMouseLeave={() => setIsHovered('')}
                    >
                      <div className='option-action mb-0 d-flex align-items-center'>
                        <img
                          src={
                            isHovered === option?.workflowActionId
                              ? option.imageOnHover
                              : option.imageOnSteps
                          }
                          width='16px'
                          height='16px'
                          alt='action-icon'
                          className='me-3'
                        />

                        {option.name}
                        <div ref={tooltipRef} className='new-tooltip'>
                          <OverlayTrigger
                            placement='bottom'
                            overlay={
                              <Tooltip id='tooltip'>
                                <p>
                                  {option.description
                                    ? option.description
                                    : formatMessage({
                                        id: 'The profile will be viewed every 72 hours',
                                      })}
                                </p>
                              </Tooltip>
                            }
                            container={tooltipRef.current}
                          >
                            <img
                              src={
                                isHovered === option?.workflowActionId
                                  ? toAbsoluteUrl('/media/icons/duotune/general/tooltipOrange.svg')
                                  : toAbsoluteUrl('/media/icons/duotune/general/tooltipWhite.svg')
                              }
                              alt='Tooltip'
                              className='text-secondary ms-1'
                              width='18px'
                              height='18px'
                            />
                          </OverlayTrigger>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              ) : null
            )}
          </Offcanvas.Body>
        </Offcanvas>
      </div>
    </>
  )
}

export default AddEndNodeDrawer
