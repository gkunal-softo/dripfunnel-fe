import React, {useEffect, useRef, useState} from 'react'
import '../styles/_template.scss'
import {toAbsoluteUrl} from '../../../../_metronic/helpers'
import OutsideClickHandler from 'react-outside-click-handler'
import {TreeNodeDropdown} from './TreeNodeDropdown'
import {AddEndNodeDropdown} from './AddEndNodeDropdown'
import {useIntl} from 'react-intl'
import {createWorkflowStep, getSingleWorkflow, getWorkflowActions} from '../core/_requests'
import {toast} from 'react-toastify'
import {useLocation} from 'react-router-dom'
import {singleWorkflow, workflowSteps} from '../core/models/_treeStructure'
import {workflowAction} from '../core/models/_actionsDropdown'
import {usePopper} from 'react-popper'
import {workflowBreadCrumbs} from '../../profile/core/_constants'
import {PageHeading} from './PageHeading'
import {actionType} from '../core/_contants'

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
  createWorkflowSteps: (a: number, b: number | null, c: string, d: boolean | null) => void
  isPositive: boolean | null
  isBinary: boolean | undefined
  dropdownOptionsList: workflowAction[]
  endSequenceAction: string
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

  return (
    <>
      <div className='node'>
        <div className='node-container'>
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
              className='ms-1'
              width='18px'
              height='18px'
              src={toAbsoluteUrl('/media/icons/duotune/general/eye.png')}
              alt='preview'
            />
            {node?.workflowAction?.name}
            <div className='card-option-wrapper'>
              <OutsideClickHandler onOutsideClick={() => setIsOpenTreeNode(false)}>
                <div onClick={() => setIsOpenTreeNode(!isOpenTreeNode)}>
                  {' '}
                  {userId && (
                    <img
                      className='me-1 cursor-pointer'
                      src={toAbsoluteUrl('/media/icons/investor/threeDots.svg')}
                      alt='kebab-menu'
                    ></img>
                  )}
                </div>{' '}
                <TreeNodeDropdown
                  isOpenTreeNode={isOpenTreeNode}
                  workflowStepId={node?.workflowStepId}
                  getSingleWorkflowData={getSingleWorkflowData}
                  workflowId={workflowId}
                />
              </OutsideClickHandler>
            </div>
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
}: {
  tree: workflowSteps
  workflowId: number
  getSingleWorkflowData: (value: number) => void
  userId: number
  createWorkflowSteps: (a: number, b: number | null, c: string, d: boolean | null) => void
  dropdownOptionsList: workflowAction[]
  endSequenceAction: string
  openAddActionBtn: number | null
  setOpenAddActionBtn: (value: number | null) => void
  openAddBtnBool: boolean | null
  setOpenAddBtnBool: (value: boolean | null) => void
}) => {
  return (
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
  )
}

const TreeDiagram = ({
  workflowSteps,
  userIdValue,
}: {
  workflowSteps?: workflowSteps | undefined
  userIdValue?: number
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
    getSingleWorkflowData(parseInt(workflowId))
  }, [])

  const createWorkflowSteps = async (
    workflowId: number,
    workflowStepId: number | null,
    workflowActionId: string,
    isPositive: boolean | null
  ) => {
    try {
      setOpenAddActionBtn(null)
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
        // setEndSequenceAction(data.find((item: {type: string}) => item.type===actionType.END))
        const endAction = data.find((item: {type: string}) => item.type === actionType.END)!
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
  console.log(singleWorkflowData)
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
          endSequenceAction={endSequenceAction!.workflowActionId}
          openAddActionBtn={openAddActionBtn}
          setOpenAddActionBtn={setOpenAddActionBtn}
          openAddBtnBool={openAddBtnBool}
          setOpenAddBtnBool={setOpenAddBtnBool}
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
        />
      ) : (
        <div className='card p-4 add-step-container card-option-wrapper'>
          <PageHeading
            title={formatMessage({id: 'Workflow'})}
            description={formatMessage({
              id: 'A workflow is a series of steps related to processing data. It is similar to the closely related concept of a business process.',
            })}
            breadcrumbs={workflowBreadCrumbs}
            breadcrumbTitle={singleWorkflowData?.name}
            workflowName={singleWorkflowData?.name}
          ></PageHeading>

          <div className='add-step-content m-2'>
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
