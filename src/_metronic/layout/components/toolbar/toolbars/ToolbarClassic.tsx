import {useEffect, useState} from 'react'
import {useIntl} from 'react-intl'
import {useLocation} from 'react-router-dom'
import {useAuth} from '../../../../../app/modules/auth'
import {getProfileCompletionAPI} from '../../../../../app/modules/profile/core/_requests'
import {useThemeMode} from '../../../../partials'

const ToolbarClassic = () => {
  const {companyId} = useAuth()
  const location = useLocation()
  const {formatMessage} = useIntl()
  const [status, setStatus] = useState(0)

  const {mode} = useThemeMode()
  const [showKebabMenu, setShowKebabMenu] = useState(false)

  useEffect(() => {
    const getProfileCompletionData = async () => {
      try {
        if (companyId) {
          const {
            data: {data: values, success},
          } = await getProfileCompletionAPI(companyId)
          if (success) {
            setStatus(values)
          }
        }
      } catch (err) {
        console.log(err)
      }
    }
    getProfileCompletionData()
  }, [companyId])

 
  return (
    <>
      {location.pathname.includes('/settings') && (
        <div className='d-flex align-items-center gap-2 gap-lg-3'>
          <div className='d-flex align-items-center w-200px w-sm-300px flex-column mt-3'>
            <div className='d-flex justify-content-between w-100 mt-auto mb-2'>
              <span className='font-size-13 text-gray-600'>
                {formatMessage({id: 'Profile Completion'})}
              </span>
              <span className='font-size-13 text-gray-600'>{status}%</span>
            </div>
            <div className='h-8px mx-3 w-100 mb-3 rounded' style={{backgroundColor: '#a1a5b7'}}>
              <div
                className='rounded h-8px'
                role='progressbar'
                style={{width: `${status}%`, backgroundColor: '#4776E6'}}
              ></div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export {ToolbarClassic}
