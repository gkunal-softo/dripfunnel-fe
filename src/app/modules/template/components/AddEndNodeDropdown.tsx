/* eslint-disable jsx-a11y/anchor-is-valid */
import {useIntl} from 'react-intl'
import '../styles/_template.scss'

const AddEndNodeDropdown = () => {
  
  const {formatMessage} = useIntl()
  
  return (
    <>
    <div className='menu menu-sub menu-sub-dropdown w-250px w-md-300px' data-kt-menu='true'>
      <div className='px-7 py-5'>
        <div className='fs-5 text-dark fw-bolder'>{formatMessage({id: 'Actions'})}</div>
      </div>

      <div className='separator border-gray-200'></div>

      <div className='option-padding' 
          >
            <p className='mb-0 text-dark'>{formatMessage({id: 'Connect'})}</p>
          </div>

          <div className='separator border-gray-200'></div>
          <div className='option-padding' 
          >
            <p className='mb-0 text-dark'>{formatMessage({id: 'Message'})}</p>
          </div>
          <div className='separator border-gray-200'></div>
          <div className='option-padding' 
          >
            <p className='mb-0 text-dark'>{formatMessage({id: 'Email'})}</p>
          </div>
    </div>
    </>
  )
}

export {AddEndNodeDropdown}
