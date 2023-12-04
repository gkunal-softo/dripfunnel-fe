import React from 'react'
import '../../styles/_campaign.scss'
import {toAbsoluteUrl} from '../../../../../_metronic/helpers'
import {ToolTipUI} from '../../../widgets/components/UI/ToolTipUI'
import {useIntl} from 'react-intl'
import {CampaignDetails} from '../../core/_models'

export const AnalyticsDataCards = ({details}: {details: CampaignDetails | undefined}) => {
  const cardDetails = [
    {
      id: '0',
      smallHeading: 'All leads',
      dataNumber: details?.leadsCount,
      showImg: true,
      img: 'lead',
    },
    {
      id: '1',
      smallHeading: 'In progress',
      dataNumber: details?.inProgress,
      img: 'in_progress',
    },
    {
      id: '2',
      smallHeading: 'Completed',
      dataNumber: details?.completed,
      img: 'completed',
    },
    {
      id: '3',
      smallHeading: 'Awaiting',
      dataNumber: details?.awaiting,
      img: 'awaiting',
    },
    {
      id: '4',
      smallHeading: 'Paused',
      dataNumber: details?.isPaused,
      img: 'paused',
    },
    {
      id: '5',
      smallHeading: 'Failed',
      dataNumber: details?.failed,
      img: 'failed',
    },
  ]

  const {formatMessage} = useIntl()
  console.log(details, ' nh')
  return (
    <>
      <div className='row bg-white px-8 pb-8 m-0 bottom-bar'>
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
              </div>
              <div>
                <p className='mt-n2 table-body-fix-text font-size-14 font-weight-500 text-muted'>
                  {data.smallHeading}
                  <span className='ps-2'>
                    {' '}
                    <ToolTipUI
                      tooltipText={formatMessage({
                        id: `GLOBAL.TOOLTIP.CAMPAIGN.CARD_SELECT.${data.smallHeading}`,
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
