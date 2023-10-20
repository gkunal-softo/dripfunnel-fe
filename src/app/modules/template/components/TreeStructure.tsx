import '../styles/_template.scss'
import {toAbsoluteUrl} from '../../../../_metronic/helpers'
import OutsideClickHandler from 'react-outside-click-handler'
import {TreeNodeDropdown} from './TreeNodeDropdown'
import {AddEndNodeDropdown} from './AddEndNodeDropdown'
import {useIntl} from 'react-intl'
import {
  createWorkflowStep,
  getSingleWorkflow,
  getSingleWorkflowStepValues,
  getWorkflowActions,
} from '../core/_requests'
import {toast} from 'react-toastify'
import {useLocation} from 'react-router-dom'
import {singleWorkflow, workflowSteps} from '../core/models/_treeStructure'
import {workflowAction} from '../core/models/_actionsDropdown'
import {usePopper} from 'react-popper'
import {workflowBreadCrumbs} from '../../profile/core/_constants'
import {PageHeading} from './PageHeading'
import {FullScreen, useFullScreenHandle} from 'react-full-screen'
import {createUseGesture, dragAction, pinchAction, wheelAction, useDrag} from '@use-gesture/react'
import {useSpring, animated} from '@react-spring/web'
import {actionType} from '../core/_contants'
import {AddWaitTimeModal} from './AddWaitTimeModal'
import {useEffect, useState} from 'react'
import React from 'react'

const TreeStructure = ({
  node,
  workflowId,
  getSingleWorkflowData,
  userId,
  parentStepId,
  createWorkflowSteps,
  isPositive,
  isBinary,
  dropdownOptionsList,
  endSequenceAction,
  openAddActionBtn,
  setOpenAddActionBtn,
  openAddBtnBool,
  setOpenAddBtnBool,
  bothChildNull,
}: {
  node: workflowSteps
  workflowId: number
  getSingleWorkflowData: (value: number) => void
  userId: number
  parentStepId: number | null
  createWorkflowSteps: (
    workflowId: number,
    workflowStepId: number | null,
    workflowActionId: string | undefined,
    isPositive: boolean | null
  ) => void
  isPositive: boolean | null
  isBinary: boolean | undefined
  dropdownOptionsList: workflowAction[]
  endSequenceAction: string | undefined
  openAddActionBtn: number | null
  setOpenAddActionBtn: (value: number | null) => void
  openAddBtnBool: boolean | null
  setOpenAddBtnBool: (value: boolean | null) => void
  bothChildNull: boolean
}) => {
  //useStates
  const [isOpenTreeNode, setIsOpenTreeNode] = useState<boolean>(false)
  const {formatMessage} = useIntl()

  const [referenceElement, setReferenceElement] = useState<any>(null)
  const [popperElement, setPopperElement] = useState<any>(null)
  const [arrowElement, setArrowElement] = useState<any>(null)
  const [openTimeModal, setOpenTimeModal] = useState<boolean>(false)
  const [delayTimeLoader, setdelayTimeLoader] = useState<boolean>(false)

  const {styles, attributes} = usePopper(referenceElement, popperElement, {
    modifiers: [{name: 'arrow', options: {element: arrowElement}}],
  })

  const handleButtonClick = () => {
    if (openAddActionBtn === parentStepId && openAddBtnBool === isPositive) {
      setOpenAddActionBtn(0)
      setOpenAddBtnBool(null)
    } else {
      setOpenAddActionBtn(parentStepId)
      setOpenAddBtnBool(isPositive)
    }
  }
  const handleOustideClickForAdd = () => {
    if (openAddActionBtn === parentStepId && openAddBtnBool === isPositive) {
      setOpenAddActionBtn(0)
      setOpenAddBtnBool(null)
    }
  }
  if (!node) {
    return (
      <>
        <div
          className={`${
            isBinary && bothChildNull ? 'margin-conditional' : ''
          } node-end-add d-flex justify-content-center`}
        >
          <div className='card-option-wrapper'>
            <OutsideClickHandler onOutsideClick={() => handleOustideClickForAdd()}>
              <button
                className='add-end-span cursor-pointer'
                type='button'
                ref={setReferenceElement}
                onClick={handleButtonClick}
              >
                {formatMessage({id: 'Add action'})}
              </button>
              <div ref={setPopperElement} style={styles.popper} {...attributes.popper}>
                <AddEndNodeDropdown
                  workflowId={workflowId}
                  isPositiveProp={isPositive}
                  workflowStepId={parentStepId}
                  createWorkflowSteps={createWorkflowSteps}
                  dropdownOptionsList={dropdownOptionsList}
                  openAddActionBtn={openAddActionBtn}
                  openAddBtnBool={openAddBtnBool}
                />
                <div ref={setArrowElement} style={styles.arrow} />
              </div>
            </OutsideClickHandler>
          </div>
          <button
            className='remove-add-span cursor-pointer'
            onClick={() =>
              createWorkflowSteps(workflowId, parentStepId, endSequenceAction, isPositive)
            }
          >
            {formatMessage({id: 'End'})}
          </button>
        </div>
      </>
    )
  }

  const handleAddWaitTime = (actionType: string | undefined) => {
    if (actionType === 'WAIT') {
      setOpenTimeModal(true)
    }
  }
  return (
    <>
      <div className='node'>
        <div
          className='node-container'
          onClick={() => handleAddWaitTime(node?.workflowAction?.type)}
        >
          <div
            className={`${
              node?.workflowAction?.type === actionType.END
                ? isBinary
                  ? 'end-node-value'
                  : 'end-node-value-margin'
                : node?.workflowAction?.type === actionType.ACTION
                ? isBinary
                  ? 'node-value'
                  : 'node-value-margin'
                : 'time-node'
            } d-flex justify-content-between`}
          >
            <img
              src={node?.workflowAction?.image}
              height='18px'
              width='18px'
              alt='icon'
              className=''
              style={{fill: 'white'}}
            />
            {node?.workflowAction?.name}
            {(node?.workflowAction?.type === actionType.END ||
              node?.workflowAction?.type === actionType.ACTION) && (
              <div className='card-option-wrapper'>
                <OutsideClickHandler onOutsideClick={() => setIsOpenTreeNode(false)}>
                  <div onClick={() => setIsOpenTreeNode(!isOpenTreeNode)}>
                    {' '}
                    {userId && (
                      <img
                        className='me-1 cursor-pointer'
                        height='18px'
                        width='18px'
                        src={toAbsoluteUrl('/media/icons/investor/three-dots-white.svg')}
                        alt='kebab-menu'
                      ></img>
                    )}
                  </div>{' '}
                  <TreeNodeDropdown
                    isOpenTreeNode={isOpenTreeNode}
                    workflowStepId={node?.workflowStepId}
                    getSingleWorkflowData={getSingleWorkflowData}
                    workflowId={workflowId}
                    hasMessage={node?.workflowAction?.hasMessage}
                  />
                </OutsideClickHandler>
              </div>
            )}
          </div>
          {node?.workflowAction?.type === actionType.END ? null : (
            <div className='vertical-line'></div>
          )}
        </div>
        {node?.workflowAction?.isBinary ? (
          node?.workflowAction?.type === actionType.END ? null : (
            <div className='horizontal-line'></div>
          )
        ) : null}
        {node?.workflowAction?.type !== actionType.END &&
          (node?.workflowAction?.isBinary ? (
            <>
              <div className='node-children'>
                <TreeStructure
                  node={node.negativeStep}
                  workflowId={workflowId}
                  getSingleWorkflowData={getSingleWorkflowData}
                  userId={userId}
                  parentStepId={node?.workflowStepId}
                  createWorkflowSteps={createWorkflowSteps}
                  isPositive={false}
                  isBinary={node?.workflowAction?.isBinary}
                  dropdownOptionsList={dropdownOptionsList}
                  endSequenceAction={endSequenceAction}
                  openAddActionBtn={openAddActionBtn}
                  setOpenAddActionBtn={setOpenAddActionBtn}
                  openAddBtnBool={openAddBtnBool}
                  setOpenAddBtnBool={setOpenAddBtnBool}
                  bothChildNull={!node.positiveStep && !node.negativeStep}
                />
                <TreeStructure
                  node={node.positiveStep}
                  workflowId={workflowId}
                  getSingleWorkflowData={getSingleWorkflowData}
                  userId={userId}
                  parentStepId={node?.workflowStepId}
                  createWorkflowSteps={createWorkflowSteps}
                  isPositive={true}
                  isBinary={node?.workflowAction?.isBinary}
                  dropdownOptionsList={dropdownOptionsList}
                  endSequenceAction={endSequenceAction}
                  openAddActionBtn={openAddActionBtn}
                  setOpenAddActionBtn={setOpenAddActionBtn}
                  openAddBtnBool={openAddBtnBool}
                  setOpenAddBtnBool={setOpenAddBtnBool}
                  bothChildNull={!node.positiveStep && !node.negativeStep}
                />
              </div>
            </>
          ) : (
            <>
              <div className='node-children'>
                <TreeStructure
                  node={node.positiveStep}
                  workflowId={workflowId}
                  getSingleWorkflowData={getSingleWorkflowData}
                  userId={userId}
                  parentStepId={node?.workflowStepId}
                  createWorkflowSteps={createWorkflowSteps}
                  isPositive={true}
                  isBinary={node?.workflowAction?.isBinary}
                  dropdownOptionsList={dropdownOptionsList}
                  endSequenceAction={endSequenceAction}
                  openAddActionBtn={openAddActionBtn}
                  setOpenAddActionBtn={setOpenAddActionBtn}
                  openAddBtnBool={openAddBtnBool}
                  setOpenAddBtnBool={setOpenAddBtnBool}
                  bothChildNull={!node.positiveStep && !node.negativeStep}
                />
              </div>
            </>
          ))}
      </div>
      <AddWaitTimeModal
        openTimeModal={openTimeModal}
        setOpenTimeModal={setOpenTimeModal}
        delayTimeLoader={delayTimeLoader}
        setdelayTimeLoader={setdelayTimeLoader}
        workflowStepId={node?.workflowStepId}
      />
    </>
  )
}
const BinaryTree = ({
  tree,
  workflowId,
  getSingleWorkflowData,
  userId,
  createWorkflowSteps,
  dropdownOptionsList,
  endSequenceAction,
  openAddActionBtn,
  setOpenAddActionBtn,
  openAddBtnBool,
  setOpenAddBtnBool,
  workflowName,
}: {
  tree: workflowSteps
  workflowId: number
  getSingleWorkflowData: (value: number) => void
  userId: number
  createWorkflowSteps: (
    workflowId: number,
    workflowStepId: number | null,
    workflowActionId: string | undefined,
    isPositive: boolean | null
  ) => void
  dropdownOptionsList: workflowAction[]
  endSequenceAction: string | undefined
  openAddActionBtn: number | null
  setOpenAddActionBtn: (value: number | null) => void
  openAddBtnBool: boolean | null
  setOpenAddBtnBool: (value: boolean | null) => void
  workflowName: string | undefined
}) => {
  const {formatMessage} = useIntl()
  const [zoomLevel, setZoomLevel] = useState(1)
  const handle = useFullScreenHandle()

  const handleToggleFullScreen = () => {
    if (handle.active) {
      handle.exit()
    } else {
      handle.enter()
    }
  }
  const useGesture = createUseGesture([dragAction, pinchAction, wheelAction])
  useEffect(() => {
    const handler = (e: Event) => e.preventDefault()
    document.addEventListener('gesturestart', handler)
    document.addEventListener('gesturechange', handler)
    document.addEventListener('gestureend', handler)
    return () => {
      document.removeEventListener('gesturestart', handler)
      document.removeEventListener('gesturechange', handler)
      document.removeEventListener('gestureend', handler)
    }
  }, [])
  const [style, api] = useSpring(() => ({
    x: 0,
    y: 0,
    scale: 1,
    rotateZ: 0,
  }))
  const ref = React.useRef<HTMLDivElement>(null)

  useGesture(
    {
      onDrag: ({pinching, cancel, offset: [x, y], ...rest}) => {
        if (pinching) return cancel()
        api.start({x, y})
      },
      onPinch: ({origin: [ox, oy], movement: [s, a], memo}) => {
        if (!memo) {
          memo = {
            scale: style.scale.get(),
            rotateZ: 0,
          }
        }

        const scale = memo.scale * s

        api.start({
          scale,
          rotateZ: memo.rotateZ,
          x: style.x.get(),
          y: style.y.get(),
        })

        setZoomLevel(scale)

        return memo
      },

      onWheel: ({event, memo = 0, offset: [_, y]}) => {
        const isMouseOrTouchpad = event && event.deltaY !== undefined

        if (!isMouseOrTouchpad) {
          const scaleDiff = y > 0 ? 0.1 : -0.1
          const newScale = style.scale.get() + scaleDiff
          const minScale = 0.5
          const maxScale = 2
          const clampedScale = Math.min(maxScale, Math.max(minScale, newScale))
          api.start({scale: clampedScale})
          setZoomLevel(clampedScale)
        }

        return memo
      },
    },
    {
      target: ref,
      drag: {from: () => [style.x.get(), style.y.get()]},
      pinch: {scaleBounds: {min: 0.5, max: 2}, rubberband: true},
    }
  )
  return (
    <div className='card p-4 add-step-container card-option-wrapper'>
      <div className='ps-2'>
        <PageHeading
          title={formatMessage({id: 'Workflow'})}
          description={formatMessage({
            id: 'A workflow is a series of steps related to processing data. It is similar to the closely related concept of a business process.',
          })}
          breadcrumbs={workflowBreadCrumbs}
          breadcrumbTitle={workflowName}
          workflowName={workflowName}
        ></PageHeading>
      </div>
      <FullScreen handle={handle} className='mt-4'>
        <div className='add-step-content' style={{overflow: 'hidden'}}>
          <div className='zoom text-center'>
            <button
              className='btn border border-primary zoom-in blue-color'
              onClick={() => {
                setZoomLevel(style.scale.get() + 0.1)
                api.start({scale: style.scale.get() + 0.1})
              }}
              disabled={zoomLevel >= 2}
            >
              &#43;
            </button>
            <div
              className='blue-color py-2 cursor-pointer'
              onClick={() => {
                setZoomLevel(1)
                api.start({scale: 1, x: 0, y: 0})
              }}
            >
              {formatMessage({id: 'Reset position'})}
            </div>
            <button
              className='btn border border-primary zoom-out blue-color'
              onClick={() => {
                setZoomLevel(style.scale.get() - 0.1)
                api.start({scale: style.scale.get() - 0.1})
              }}
              disabled={zoomLevel <= 0.5}
            >
              &minus;
            </button>
          </div>
          <div className='screen-fit cursor-pointer' onClick={handleToggleFullScreen}>
            <img
              src={toAbsoluteUrl('/media/icons/duotune/general/screenFit.svg')}
              alt='screenFit'
              height='24px'
              width='24px'
            />
          </div>
          <animated.div ref={ref} style={style} className='drag-action'>
            <div className='main-screen d-flex justify-content-center align-items-center'>
              <div className='binary-tree'>
                <TreeStructure
                  node={tree}
                  workflowId={workflowId}
                  getSingleWorkflowData={getSingleWorkflowData}
                  userId={userId}
                  parentStepId={tree?.workflowStepId}
                  createWorkflowSteps={createWorkflowSteps}
                  isPositive={null}
                  isBinary={tree?.workflowAction?.isBinary}
                  dropdownOptionsList={dropdownOptionsList}
                  endSequenceAction={endSequenceAction}
                  openAddActionBtn={openAddActionBtn}
                  setOpenAddActionBtn={setOpenAddActionBtn}
                  openAddBtnBool={openAddBtnBool}
                  setOpenAddBtnBool={setOpenAddBtnBool}
                  bothChildNull={!tree.positiveStep && !tree.positiveStep}
                />
              </div>
            </div>
          </animated.div>
        </div>
      </FullScreen>
    </div>
  )
}

const TreeDiagram = ({
  workflowSteps,
  userIdValue,
  isCampaign,
}: {
  workflowSteps?: workflowSteps | undefined
  userIdValue?: number
  isCampaign?: boolean
}) => {
  // useStates
  const [singleWorkflowData, setSingleWorkflowData] = useState<singleWorkflow>()
  const [dropdownOptionsList, setDropdownOptionsList] = useState<workflowAction[]>([])
  const [endSequenceAction, setEndSequenceAction] = useState<workflowAction>()
  const [openAddActionBtn, setOpenAddActionBtn] = useState<number | null>(0)
  const [openAddBtnBool, setOpenAddBtnBool] = useState<boolean | null>(false)
  const [openFirstAddBtnBool, setOpenFirstAddBtnBool] = useState<boolean>(false)
  const [referenceElementFirst, setReferenceElementFirst] = useState<any>(null)
  const [popperElementFirst, setPopperElementFirst] = useState<any>(null)
  const [arrowElementFirst, setArrowElementFirst] = useState<any>(null)

  const {styles, attributes} = usePopper(referenceElementFirst, popperElementFirst, {
    modifiers: [{name: 'arrow', options: {element: arrowElementFirst}}],
  })
  const {formatMessage} = useIntl()
  const location = useLocation()
  const pathname = location.pathname
  const parts = pathname.split('/')
  const workflowId = parts[parts.length - 1]

  const getSingleWorkflowData = async (workflowId: number) => {
    try {
      const {
        data: {data, success, errors},
      } = await getSingleWorkflow(workflowId)
      if (success) {
        setSingleWorkflowData(data)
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
    if (isCampaign) {
      null
    } else {
      getSingleWorkflowData(parseInt(workflowId))
    }
  }, [])

  const createWorkflowSteps = async (
    workflowId: number,
    workflowStepId: number | null,
    workflowActionId: string | undefined,
    isPositive: boolean | null
  ) => {
    try {
      setOpenAddActionBtn(null)
      if (workflowId && workflowActionId) {
        const {
          data: {success, errors},
        } = await createWorkflowStep(workflowId, workflowStepId, workflowActionId, isPositive)
        if (success) {
          toast.success(formatMessage({id: 'Action added successfully'}))
          getSingleWorkflowData!(workflowId)
          getAllWorkflowActions()
        } else {
          errors.forEach((error: string) => {
            toast.error(formatMessage({id: error}))
          })
        }
      }
    } catch (err) {
      console.log(err)
    }
  }
  const getAllWorkflowActions = async () => {
    try {
      const {
        data: {data, success, errors},
      } = await getWorkflowActions()

      if (success) {
        setDropdownOptionsList(data.filter((obj: {type: string}) => obj.type !== actionType.END))
        const endAction = data.filter((item: {type: string}) => item.type === actionType.END)!
        setEndSequenceAction(endAction)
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

  const [zoomLevel, setZoomLevel] = useState(1)
  const handle = useFullScreenHandle()
  const handleToggleFullScreen = () => {
    if (handle.active) {
      handle.exit()
    } else {
      handle.enter()
    }
  }
  const useGesture = createUseGesture([dragAction, pinchAction, wheelAction])
  useEffect(() => {
    const handler = (e: Event) => e.preventDefault()
    document.addEventListener('gesturestart', handler)
    document.addEventListener('gesturechange', handler)
    document.addEventListener('gestureend', handler)
    return () => {
      document.removeEventListener('gesturestart', handler)
      document.removeEventListener('gesturechange', handler)
      document.removeEventListener('gestureend', handler)
    }
  }, [])
  const [style, api] = useSpring(() => ({
    x: 0,
    y: 0,
    scale: 1,
    rotateZ: 0,
  }))
  const ref = React.useRef<HTMLDivElement>(null)

  useGesture(
    {
      onDrag: ({pinching, cancel, offset: [x, y], ...rest}) => {
        console.log('ondrag')
        if (pinching) return cancel()
        api.start({x, y})
      },
      onPinch: ({origin: [ox, oy], first, movement: [ms], offset: [s, a], memo}) => {
        console.log('onpinch')
        if (first) {
          const {width, height, x, y} = ref.current!.getBoundingClientRect()
          const tx = ox - (x + width / 2)
          const ty = oy - (y + height / 2)
          memo = [style.x.get(), style.y.get(), tx, ty]
        }

        const x = memo[0] - (ms - 1) * memo[2]
        const y = memo[1] - (ms - 1) * memo[3]
        api.start({scale: s, rotateZ: a, x, y})
        setZoomLevel(s)
        return memo
      },
      onWheel: ({event, memo = 0, offset: [_, y]}) => {
        console.log('onwheel')
        const isMouseOrTouchpad = event && event.deltaY !== undefined

        if (!isMouseOrTouchpad) {
          const scaleDiff = y > 0 ? 0.1 : -0.1
          const newScale = style.scale.get() + scaleDiff
          const minScale = 0.5
          const maxScale = 2
          const clampedScale = Math.min(maxScale, Math.max(minScale, newScale))
          api.start({scale: clampedScale})
          setZoomLevel(clampedScale)
        }

        return memo
      },
    },
    {
      target: ref,
      drag: {from: () => [style.x.get(), style.y.get()]},
      pinch: {scaleBounds: {min: 0.5, max: 2}, rubberband: true},
    }
  )
  return (
    <>
      {singleWorkflowData?.workflowSteps ? (
        <BinaryTree
          tree={singleWorkflowData?.workflowSteps}
          workflowId={parseInt(workflowId)}
          getSingleWorkflowData={getSingleWorkflowData}
          userId={singleWorkflowData?.userId}
          createWorkflowSteps={createWorkflowSteps}
          dropdownOptionsList={dropdownOptionsList}
          endSequenceAction={endSequenceAction?.workflowActionId}
          openAddActionBtn={openAddActionBtn}
          setOpenAddActionBtn={setOpenAddActionBtn}
          openAddBtnBool={openAddBtnBool}
          setOpenAddBtnBool={setOpenAddBtnBool}
          workflowName={singleWorkflowData?.name}
        />
      ) : workflowSteps ? (
        <BinaryTree
          tree={workflowSteps}
          workflowId={parseInt(workflowId)}
          getSingleWorkflowData={getSingleWorkflowData}
          userId={userIdValue ?? 0}
          createWorkflowSteps={createWorkflowSteps}
          dropdownOptionsList={dropdownOptionsList}
          endSequenceAction={endSequenceAction!.workflowActionId}
          openAddActionBtn={openAddActionBtn}
          setOpenAddActionBtn={setOpenAddActionBtn}
          openAddBtnBool={openAddBtnBool}
          setOpenAddBtnBool={setOpenAddBtnBool}
          workflowName={singleWorkflowData?.name}
        />
      ) : (
        <div className='card p-4 add-step-container card-option-wrapper'>
          <div className='ps-2'>
            <PageHeading
              title={formatMessage({id: 'Workflow'})}
              description={formatMessage({
                id: 'A workflow is a series of steps related to processing data. It is similar to the closely related concept of a business process.',
              })}
              breadcrumbs={workflowBreadCrumbs}
              breadcrumbTitle={singleWorkflowData?.name}
              workflowName={singleWorkflowData?.name}
            ></PageHeading>
          </div>
          <FullScreen handle={handle} className='fullscreen mt-4'>
            <div className={`add-step-content`} style={{overflow: 'hidden'}}>
              <div className='zoom text-center'>
                <button
                  className='btn border border-primary zoom-in py-1 px-3 blue-color'
                  onClick={() => {
                    setZoomLevel(zoomLevel + 0.1)
                    api.start({scale: style.scale.get() + 0.1})
                  }}
                  disabled={zoomLevel >= 2}
                >
                  &#43;
                </button>
                <div
                  className='blue-color py-2 cursor-pointer'
                  onClick={() => {
                    setZoomLevel(1)
                    api.start({scale: 1, x: 0, y: 0})
                  }}
                >
                  {formatMessage({id: 'Reset position'})}
                </div>
                <button
                  className='btn border border-primary zoom-out py-1 px-3 blue-color'
                  onClick={() => {
                    setZoomLevel(zoomLevel - 0.1)
                    api.start({scale: style.scale.get() - 0.1})
                  }}
                  disabled={zoomLevel <= 0.5}
                >
                  &minus;
                </button>
              </div>
              <div className='screen-fit cursor-pointer' onClick={handleToggleFullScreen}>
                <img
                  src={toAbsoluteUrl('/media/icons/duotune/general/screenFit.svg')}
                  alt='screenFit'
                  height='24px'
                  width='24px'
                />
              </div>
              <animated.div ref={ref} style={style} className='drag-action'>
                <div className='main-screen d-flex justify-content-center align-items-center'>
                  <div className='add-action text-center'>
                    <div className='fw-bold my-2'>{formatMessage({id: 'Add new Actions'})}</div>
                    <button
                      ref={setReferenceElementFirst}
                      className='btn add-step-button fw-bold'
                      onClick={() => {
                        setOpenFirstAddBtnBool(!openFirstAddBtnBool)
                      }}
                    >
                      <img
                        src={toAbsoluteUrl('/media/icons/duotune/general/plusCircle.svg')}
                        alt='plus'
                        height='16px'
                        width='16px'
                        className='me-2'
                      />
                      {formatMessage({id: 'Add Action'})}
                    </button>
                  </div>
                </div>
              </animated.div>
            </div>
          </FullScreen>
          <div ref={setPopperElementFirst} style={styles.popper} {...attributes.popper}>
            <AddEndNodeDropdown
              openFirstAddBtnBool={openFirstAddBtnBool}
              workflowId={parseInt(workflowId)}
              isPositiveProp={true}
              workflowStepId={
                singleWorkflowData?.workflowSteps
                  ? singleWorkflowData?.workflowSteps?.workflowStepId
                  : null
              }
              createWorkflowSteps={createWorkflowSteps}
              dropdownOptionsList={dropdownOptionsList}
              openAddActionBtn={openAddActionBtn}
              openAddBtnBool={openAddBtnBool}
            />
            <div ref={setArrowElementFirst} style={styles.arrow} />
          </div>
        </div>
      )}
    </>
  )
}

export default TreeDiagram
