import React from 'react'
import {toAbsoluteUrl} from '../../../../_metronic/helpers'
import {useIntl} from 'react-intl'
import {useNavigate} from 'react-router-dom'

const NoDataPage = ({
  flex,
  showBtn,
  BtnText,
  width,
  mainfileActivity,
}: {
  flex?: boolean
  showBtn?: boolean
  BtnText?: string
  width?: any
  mainfileActivity?: boolean
}) => {
  const {formatMessage} = useIntl()
  const navigate = useNavigate()

  return (
    <div
      className={`pt-5 ${
        mainfileActivity ? '' : 'no-data-page-share-drawer'
      } w-100 bg-white d-flex align-items-center justify-content-center h-100`}
    >
      <div
        className={`d-flex ${flex ? 'flex-column' : 'flex-row'} gap-15 align-items-center ${
          width ? width : 'width'
        }`}
      >
        <div style={{order: flex ? 2 : 1}}>
          <img
            src={toAbsoluteUrl('/media/icons/investor-updates/NoDataImg.svg')}
            alt='no-data-img'
            height={206}
            width={310}
          />
        </div>
        <div className='w-100' style={{order: flex ? 1 : 2}}>
          <h1>{formatMessage({id: 'Nothing to show'})}</h1>
          <p>
            {formatMessage({
              id: 'Currently we don’t have anything to show here.',
            })}
          </p>
          {showBtn === false || showBtn === undefined ? null : (
            <div>
              {' '}
              <button
                className='btn btn-bg-primary font-size-13 text-white font-weight-400 w-125px'
                onClick={() => {
                  navigate('/data-rooms/files')
                }}
              >
                {BtnText}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default NoDataPage
