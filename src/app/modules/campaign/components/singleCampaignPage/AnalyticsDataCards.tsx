import React from 'react'
import '../../styles/_campaign.scss'
import {toAbsoluteUrl} from '../../../../../_metronic/helpers'

export const AnalyticsDataCards = () => {
  const cardDetails = [
    {
      id: '0',
      smallHeading: 'All leads',
      dataNumber: '0',
      showImg: true,
    },
    {
      id: '1',
      smallHeading: 'In progress',
      dataNumber: '0',
    },
    {
      id: '2',
      smallHeading: 'Completed',
      dataNumber: '0',
    },
    {
      id: '3',
      smallHeading: 'Awaiting',
      dataNumber: '0',
    },
    {
      id: '4',
      smallHeading: 'Paused',
      dataNumber: '0',
    },
    {
      id: '5',
      smallHeading: 'Failed',
      dataNumber: '0',
    },
    {
      id: '6',
      smallHeading: 'Blacklisted',
      dataNumber: '0',
    },
  ]
  return (
    <>
      <div className='row g-6 g-xl-9 bg-white p-5'>
        {cardDetails.map((data) => (
          <div className='col-md-4 col-xl-2' key={data.id}>
            <div className='border border-solid border-gray-200 custom-small-cards'>
              <div className='d-flex justify-content-start mt-3'>
                <img
                  className='me-4'
                  src={toAbsoluteUrl('/media/icons/investor/user_icon_with_background.svg')}
                  alt='icon-1'
                  height='23px'
                  width='23px'
                />
                <p className='fw-bold fs-4 me-4'>{data?.dataNumber}</p>
                {data?.showImg ? (
                  <img
                    src={toAbsoluteUrl('/media/icons/investor/user_icon_with_background.svg')}
                    alt='icon-1'
                    height='23px'
                    width='23px'
                  />
                ) : (
                  ''
                )}
              </div>
              <p className='fw-semibold small-heading'>{data?.smallHeading}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
