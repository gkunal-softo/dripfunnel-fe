import React, {useEffect, useState} from 'react'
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
}) => {
  //useStates
  const [isOpenTreeNode, setIsOpenTreeNode] = useState<boolean>(false)
  const [isPositiveProp, setIsPositiveProp] = useState<boolean | null>(false)
  const {formatMessage} = useIntl()
  if (!node) {
    return (
      <>
        <div
          className={`${
            isBinary ? 'margin-conditional' : ''
          } node-end-add d-flex justify-content-center`}
        >
          <div className='card-option-wrapper'>
            <button
              data-kt-menu-trigger='click'
              data-kt-menu-placement='bottom-end'
              data-kt-menu-flip='top-end'
              className='add-end-span cursor-pointer'
              onClick={() => setIsPositiveProp(isPositive)}
            >
              {formatMessage({id: 'Add action'})}
            </button>
            <AddEndNodeDropdown
              workflowId={workflowId}
              isPositiveProp={isPositiveProp}
              workflowStepId={parentStepId}
              createWorkflowSteps={createWorkflowSteps}
              dropdownOptionsList={dropdownOptionsList}
            />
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
              node?.workflowAction?.isEnd ? 'end-node-value' : 'node-value'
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
          {node?.workflowAction?.isEnd ? null : <div className='vertical-line'></div>}
        </div>
        {node?.workflowAction?.isBinary ? (
          node?.workflowAction?.isEnd ? null : (
            <div className='horizontal-line'></div>
          )
        ) : null}
        {!node?.workflowAction?.isEnd &&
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
}: {
  tree: workflowSteps
  workflowId: number
  getSingleWorkflowData: (value: number) => void
  userId: number
  createWorkflowSteps: (a: number, b: number | null, c: string, d: boolean | null) => void
  dropdownOptionsList: workflowAction[]
  endSequenceAction: string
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
      />
    </div>
  )
}

const TreeDiagram = ({
  workflowSteps,
  userIdValue,
}: {
  workflowSteps?: any | undefined
  userIdValue?: any
}) => {
  // useStates
  const [singleWorkflowData, setSingleWorkflowData] = useState<singleWorkflow>()
  const [dropdownOptionsList, setDropdownOptionsList] = useState<workflowAction[]>([])
  const [endSequenceAction, setEndSequenceAction] = useState<workflowAction>()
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
  const getAllWorkflowActions = async () => {
    try {
      const {
        data: {data, success, errors},
      } = await getWorkflowActions()

      if (success) {
        setDropdownOptionsList(data.filter((obj: {isEnd: boolean}) => !obj.isEnd))
        setEndSequenceAction(data.find((item: {isEnd: boolean}) => item.isEnd))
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
      {singleWorkflowData?.workflowSteps ? (
        <BinaryTree
          tree={singleWorkflowData?.workflowSteps}
          workflowId={parseInt(workflowId)}
          getSingleWorkflowData={getSingleWorkflowData}
          userId={singleWorkflowData?.userId}
          createWorkflowSteps={createWorkflowSteps}
          dropdownOptionsList={dropdownOptionsList}
          endSequenceAction={endSequenceAction!.workflowActionId}
        />
      ) : workflowSteps ? (
        <BinaryTree
          tree={workflowSteps}
          workflowId={parseInt(workflowId)}
          getSingleWorkflowData={getSingleWorkflowData}
          userId={userIdValue}
          createWorkflowSteps={createWorkflowSteps}
          dropdownOptionsList={dropdownOptionsList}
          endSequenceAction={endSequenceAction!.workflowActionId}
        />
      ) : (
        <div className='add-step-container card-option-wrapper'>
          <button
            data-kt-menu-trigger='click'
            data-kt-menu-placement='bottom-end'
            data-kt-menu-flip='top-end'
            className='btn add-step-button'
          >
            {formatMessage({id: 'Add'})}
          </button>
          <AddEndNodeDropdown
            workflowId={parseInt(workflowId)}
            isPositiveProp={true}
            workflowStepId={
              singleWorkflowData?.workflowSteps
                ? singleWorkflowData?.workflowSteps?.workflowStepId
                : null
            }
            createWorkflowSteps={createWorkflowSteps}
            dropdownOptionsList={dropdownOptionsList}
          />
        </div>
      )}
    </>
  )
}

export default TreeDiagram
