import React, {useEffect, useState} from 'react'
import '../styles/_template.scss'
import {toAbsoluteUrl} from '../../../../_metronic/helpers'
import OutsideClickHandler from 'react-outside-click-handler'
import {TreeNodeDropdown} from './TreeNodeDropdown'
import {AddEndNodeDropdown} from './AddEndNodeDropdown'
import {useIntl} from 'react-intl'
import {getSingleWorkflow, getWorkflowActions} from '../core/_requests'
import {toast} from 'react-toastify'
import {useLocation} from 'react-router-dom'
import {singleWorkflow, workflowSteps} from '../core/models/_treeStructure'

const TreeStructure = ({
  node,
  workflowId,
  getSingleWorkflowData,
  userId,
}: {
  node: workflowSteps
  workflowId: number
  getSingleWorkflowData: (value: number) => void
  userId: number
}) => {
  if (!node) {
    return null
  }
  //useStates
  const [isOpenTreeNode, setIsOpenTreeNode] = useState<boolean>(false)
  const [isPositiveProp, setIsPositiveProp] = useState<boolean>(false)
  const {formatMessage} = useIntl()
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
              {node.negativeStep === null && node.positiveStep === null && (
                <div className='node-children'>
                  <div
                    className={`${
                      node?.workflowAction?.isBinary ? 'margin-conditional' : ''
                    } node-end-add margin-conditional d-flex justify-content-center`}
                  >
                    <div className='card-option-wrapper'>
                      <button
                        id='addButtonDropdown'
                        data-kt-menu-trigger='click'
                        data-kt-menu-placement='bottom-end'
                        data-kt-menu-flip='top-end'
                        className='add-end-span cursor-pointer'
                        onClick={() => setIsPositiveProp(false)}
                      >
                        {formatMessage({id: 'Add action'})}
                      </button>
                      <AddEndNodeDropdown
                        workflowId={workflowId}
                        getSingleWorkflowData={getSingleWorkflowData}
                        isPositiveProp={isPositiveProp}
                        workflowStepId={node?.workflowStepId}
                      />
                    </div>
                    <button className='remove-add-span cursor-pointer'>
                      {formatMessage({id: 'End'})}
                    </button>
                  </div>
                  <div
                    className={`${
                      node?.workflowAction?.isBinary ? 'margin-conditional' : ''
                    } node-end-add margin-conditional d-flex justify-content-center`}
                  >
                    <div className='card-option-wrapper'>
                      <button
                        id='addButtonDropdown'
                        data-kt-menu-trigger='click'
                        data-kt-menu-placement='bottom-end'
                        data-kt-menu-flip='top-end'
                        className='add-end-span cursor-pointer'
                        onClick={() => setIsPositiveProp(true)}
                      >
                        {formatMessage({id: 'Add action'})}
                      </button>
                      <AddEndNodeDropdown
                        workflowId={workflowId}
                        getSingleWorkflowData={getSingleWorkflowData}
                        isPositiveProp={isPositiveProp}
                        workflowStepId={node?.workflowStepId}
                      />
                    </div>
                    <button className='remove-add-span cursor-pointer'>
                      {formatMessage({id: 'End'})}
                    </button>
                  </div>
                </div>
              )}
              {node.negativeStep !== null && node.positiveStep !== null && (
                <div className='node-children'>
                  <TreeStructure
                    node={node.negativeStep}
                    workflowId={workflowId}
                    getSingleWorkflowData={getSingleWorkflowData}
                    userId={userId}
                  />
                  <TreeStructure
                    node={node.positiveStep}
                    workflowId={workflowId}
                    getSingleWorkflowData={getSingleWorkflowData}
                    userId={userId}
                  />
                </div>
              )}
              {(node.negativeStep !== null && node.positiveStep === null && (
                <div className='node-children'>
                  <TreeStructure
                    node={node.negativeStep}
                    workflowId={workflowId}
                    getSingleWorkflowData={getSingleWorkflowData}
                    userId={userId}
                  />
                  <div className='node-end-add d-flex justify-content-center'>
                    <div className='card-option-wrapper'>
                      <button
                        id='addButtonDropdown'
                        data-kt-menu-trigger='click'
                        data-kt-menu-placement='bottom-end'
                        data-kt-menu-flip='top-end'
                        className='add-end-span cursor-pointer'
                        onClick={() => setIsPositiveProp(true)}
                      >
                        {formatMessage({id: 'Add action'})}
                      </button>
                      <AddEndNodeDropdown
                        workflowId={workflowId}
                        getSingleWorkflowData={getSingleWorkflowData}
                        isPositiveProp={isPositiveProp}
                        workflowStepId={node?.workflowStepId}
                      />
                    </div>
                    <button className='remove-add-span cursor-pointer'>
                      {formatMessage({id: 'End'})}
                    </button>
                  </div>
                </div>
              )) ||
                (node.negativeStep === null && node.positiveStep !== null && (
                  <div className='node-children'>
                    <div className='node-end-add d-flex justify-content-center'>
                      <div className='card-option-wrapper'>
                        <button
                          id='addButtonDropdown'
                          data-kt-menu-trigger='click'
                          data-kt-menu-placement='bottom-end'
                          data-kt-menu-flip='top-end'
                          className='add-end-span cursor-pointer'
                          onClick={() => setIsPositiveProp(false)}
                        >
                          {formatMessage({id: 'Add action'})}
                        </button>
                        <AddEndNodeDropdown
                          workflowId={workflowId}
                          getSingleWorkflowData={getSingleWorkflowData}
                          isPositiveProp={isPositiveProp}
                          workflowStepId={node?.workflowStepId}
                        />
                      </div>
                      <button className='remove-add-span cursor-pointer'>
                        {formatMessage({id: 'End'})}
                      </button>
                    </div>
                    <TreeStructure
                      node={node.positiveStep}
                      workflowId={workflowId}
                      getSingleWorkflowData={getSingleWorkflowData}
                      userId={userId}
                    />
                  </div>
                ))}
            </>
          ) : (
            <>
              {node.positiveStep === null && (
                <div className='node-end-add d-flex justify-content-center'>
                  <div className='card-option-wrapper'>
                    <button
                      id='addButtonDropdown'
                      data-kt-menu-trigger='click'
                      data-kt-menu-placement='bottom-end'
                      data-kt-menu-flip='top-end'
                      className='add-end-span cursor-pointer'
                      onClick={() => setIsPositiveProp(true)}
                    >
                      {formatMessage({id: 'Add action'})}
                    </button>
                    <AddEndNodeDropdown
                      workflowId={workflowId}
                      getSingleWorkflowData={getSingleWorkflowData}
                      isPositiveProp={isPositiveProp}
                      workflowStepId={node?.workflowStepId}
                    />
                  </div>
                  <button className='remove-add-span cursor-pointer'>
                    {formatMessage({id: 'End'})}
                  </button>
                </div>
              )}
              {node.positiveStep !== null && (
                <div className='node-children'>
                  <TreeStructure
                    node={node.positiveStep}
                    workflowId={workflowId}
                    getSingleWorkflowData={getSingleWorkflowData}
                    userId={userId}
                  />
                </div>
              )}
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
}: {
  tree: workflowSteps
  workflowId: number
  getSingleWorkflowData: (value: number) => void
  userId: number
}) => {
  return (
    <div className='binary-tree'>
      <TreeStructure
        node={tree}
        workflowId={workflowId}
        getSingleWorkflowData={getSingleWorkflowData}
        userId={userId}
      />
    </div>
  )
}

const TreeDiagram = () => {
  // useStates
  const [singleWorkflowData, setSingleWorkflowData] = useState<singleWorkflow>()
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

  return (
    <>
      {singleWorkflowData?.workflowSteps ? (
        <BinaryTree
          tree={singleWorkflowData?.workflowSteps}
          workflowId={parseInt(workflowId)}
          getSingleWorkflowData={getSingleWorkflowData}
          userId={singleWorkflowData?.userId}
        />
      ) : (
        <div className='add-step-container card-option-wrapper'>
          <button
            id='addButtonDropdown'
            data-kt-menu-trigger='click'
            data-kt-menu-placement='bottom-end'
            data-kt-menu-flip='top-end'
            className='btn add-step-button'
          >
            {formatMessage({id: 'Add'})}
          </button>
          <AddEndNodeDropdown
            workflowId={parseInt(workflowId)}
            getSingleWorkflowData={getSingleWorkflowData}
            isPositiveProp={true}
            workflowStepId={
              singleWorkflowData?.workflowSteps
                ? singleWorkflowData?.workflowSteps?.workflowStepId
                : null
            }
          />
        </div>
      )}
    </>
  )
}

export default TreeDiagram
