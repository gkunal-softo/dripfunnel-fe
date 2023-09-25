/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC} from 'react'
import {useIntl} from 'react-intl'
import '../styles/_template.scss'

const TreeNodeDropdown = ({isOpenTreeNode}:{isOpenTreeNode:boolean}) => {
  
  const {formatMessage} = useIntl()
  
  return (
    <>
    {isOpenTreeNode?(
    <div className='menu menu-sub menu-sub-dropdown data-room-option-dropdown show tree-node-dropdown'>
    <div className='option-padding' 
          >
            <p className='mb-0 text-dark'>{formatMessage({id: 'Remove'})}</p>
          </div>

          <div className='separator border-gray-200'></div>
          <div className='option-padding' 
          >
            <p className='mb-0 text-dark'>{formatMessage({id: 'Add New'})}</p>
          </div>
    </div>
    ):null}
    </>
  )
}

export {TreeNodeDropdown}
