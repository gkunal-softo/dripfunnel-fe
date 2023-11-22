import {useIntl} from 'react-intl'
import {toAbsoluteUrl} from '../../../../../_metronic/helpers'

export const SelectLinkedInAccount = () => {
  const {formatMessage} = useIntl()

  return (
    <>
      <div className='mb-4 Template-Card-Wrapper'>
        <div className='w-100 d-flex flex-column'>
          <div className='d-flex flex-row justify-content-between m-8'>
            <div className='d-flex flex-row'>
              <img
                src={toAbsoluteUrl('/media/icons/duotune/general/Leads.svg')}
                alt='No Image'
                height='55px'
                width='55px'
              />
              <div className='d-flex flex-center ms-3'>
                <span className='text-dark fw-bold fs-6'>nikita</span>
              </div>
            </div>
            <div className='my-3'>
              <div className='d-flex justify-content-md-start mb-0'>
                <img
                  className='me-2'
                  src={toAbsoluteUrl('/media/icons/investor/user_with_bg.svg')}
                  height='16px'
                  width='16px'
                />
                <span className='fw-bold font-size-14 font-weight-600'>
                  {formatMessage({id: 'Leads'})}
                </span>
              </div>
              <span className='font-size-12 font-weight-400 text-muted'>
                {formatMessage({id: 'All leads'})}
              </span>
            </div>
            \
          </div>
        </div>
      </div>
    </>
  )
}
