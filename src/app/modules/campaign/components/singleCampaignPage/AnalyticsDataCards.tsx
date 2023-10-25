import React from 'react'
import '../../styles/_campaign.scss'
import {toAbsoluteUrl} from '../../../../../_metronic/helpers'
import {ToolTipUI} from '../../../widgets/components/UI/ToolTipUI'
import {useIntl} from 'react-intl'

export const AnalyticsDataCards = () => {
  const cardDetails = [
    {
      id: '0',
      smallHeading: 'All leads',
      dataNumber: '100',
      showImg: true,
      img: 'lead',
    },
    {
      id: '1',
      smallHeading: 'In progress',
      dataNumber: '100',
      img: 'in_progress',
    },
    {
      id: '2',
      smallHeading: 'Completed',
      dataNumber: '100',
      img: 'completed',
    },
    {
      id: '3',
      smallHeading: 'Awaiting',
      dataNumber: '100',
      img: 'awaiting',
    },
    {
      id: '4',
      smallHeading: 'Paused',
      dataNumber: '100',
      img: 'paused',
    },
    {
      id: '5',
      smallHeading: 'Failed',
      dataNumber: '100',
      img: 'failed',
    },
    {
      id: '6',
      smallHeading: 'Blacklisted',
      dataNumber: '0',
      img: 'blacklisted',
    },
  ]

  const {formatMessage} = useIntl()

  return (
    <>
      <div className='row bg-white px-10 pb-10 m-0'>
        {cardDetails.map((data) => (
          <div className='col-md-4 col-xl-2 ps-0 pt-3' key={data.id}>
            <div className='border border-solid border-gray-200 custom-small-cards d-flex flex-column justify-content-center align-items-center'>
              <div className='d-flex justify-content-start mt-3'>
                <img
                  className='me-4'
                  src={toAbsoluteUrl(`/media/campaign/${data.img}.svg`)}
                  alt='icon-1'
                  height='23px'
                  width='23px'
                />
                <p className='fw-bold fs-4 me-4'>{data?.dataNumber}</p>
                {/* {data?.showImg ? (
                  <img
                    src={toAbsoluteUrl('/media/icons/investor/user_icon_with_background.svg')}
                    alt='icon-1'
                    height='23px'
                    width='23px'
                  />
                ) : (
                  ''
                )} */}
              </div>
              {/* <p className='fw-semibold small-heading'>{data?.smallHeading}</p> */}
              <div>
                <p className='mt-n2 table-body-fix-text font-size-14 font-weight-500 text-muted'>
                  {data.smallHeading}
                  <span className='ps-2'>
                    {' '}
                    <ToolTipUI
                      tooltipText={formatMessage({
                        id: 'GLOBAL.TOOLTIP.CAMPAIGN.CARD_SELECT',
                      })}
                    />
                  </span>{' '}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
