import React, {useEffect, useState} from 'react'
import '../styles/_template.scss'
import {toAbsoluteUrl} from '../../../../_metronic/helpers'
import OutsideClickHandler from 'react-outside-click-handler'
import {TreeNodeDropdown} from './TreeNodeDropdown'
import {AddEndNodeDropdown} from './AddEndNodeDropdown'
import {useIntl} from 'react-intl'
import {getSingleWorkflow} from '../core/_requests'
import {toast} from 'react-toastify'
import {useLocation} from 'react-router-dom'

const TreeStructure = ({node}: any) => {
  if (!node) {
    return null
  }

  //useStates
  const [isOpenTreeNode, setIsOpenTreeNode] = useState<boolean>(false)
  const {formatMessage} = useIntl()
  return (
    <>
      <div className='node'>
        <div className='node-container'>
          <div className='node-value d-flex justify-content-between'>
            <img
              className='ms-1'
              width='18px'
              height='18px'
              src={toAbsoluteUrl('/media/icons/duotune/general/eye.png')}
            />
            {node.value}
            <div className='card-option-wrapper'>
              <OutsideClickHandler onOutsideClick={() => setIsOpenTreeNode(false)}>
                <div onClick={() => setIsOpenTreeNode(!isOpenTreeNode)}>
                  {' '}
                  <img
                    className='me-1 cursor-pointer'
                    src={toAbsoluteUrl('media/icons/investor/threeDots.svg')}
                    alt=''
                  ></img>
                </div>{' '}
                <TreeNodeDropdown isOpenTreeNode={isOpenTreeNode} />
              </OutsideClickHandler>
            </div>
          </div>
          <div className='vertical-line'></div>
        </div>
        {node.left !== null && node.right !== null ? <div className='horizontal-line'></div> : null}
        {node.left !== null && node.right !== null ? (
          <div className='node-children'>
            <TreeStructure node={node.left} />
            <TreeStructure node={node.right} />
          </div>
        ) : (
          <div className='node-end-add d-flex justify-content-center'>
            <div className='card-option-wrapper'>
              <button
                id='addButtonDropdown'
                data-kt-menu-trigger='click'
                data-kt-menu-placement='bottom-end'
                data-kt-menu-flip='top-end'
                className='add-end-span cursor-pointer'
              >
                {formatMessage({id: 'Add'})}
              </button>
              <AddEndNodeDropdown />
            </div>
            <button className='remove-add-span cursor-pointer'>
              {formatMessage({id: 'Remove'})}
            </button>
          </div>
        )}
      </div>
    </>
  )
}
const BinaryTree = ({tree}: any) => {
  return (
    <div className='binary-tree'>
      <TreeStructure node={tree} />
    </div>
  )
}

const TreeDiagram = () => {
  const treeData = {
    value: 'A',
    left: {
      value: 'B',
      left: {
        value: 'D',
        left: null,
        right: null,
      },
      right: {
        value: 'E',
        left: null,
        right: null,
      },
    },
    right: {
      value: 'C',
      left: {
        value: 'F',
        left: null,
        right: null,
      },
      right: {
        value: 'G',
        left: null,
        right: null,
      },
    },
  }
  // useStates 
  const [singleWorkflowData, setSingleWorkflowData] = useState<any>([])
  const {formatMessage} = useIntl()
  const location = useLocation()
  const pathname = location.pathname
  const parts = pathname.split('/')
  const workflowId = parts[parts.length - 1]

  const getSingleWorkflowData = async (workflowId:number) => {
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
  useEffect(()=>{
    getSingleWorkflowData(parseInt(workflowId))
  },[])
  return (
    <>
    {singleWorkflowData?.workflowSteps?
  <BinaryTree tree={treeData} />:<div className='add-step-container'><button className='btn add-step-button'>Add</button></div>}
  </>
  )
}

export default TreeDiagram
