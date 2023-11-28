import {Activity} from '../core/models/Activity'
import {useIntl} from 'react-intl'
import {RequestLimits} from '../core/_constant'
import {toAbsoluteUrl} from '../../../../_metronic/helpers'
import {useDateFormat} from '../../../hooks/useDateFormat'
import {DateTime} from 'luxon'
import {useTimeFormat} from '../../../hooks/useTimeFormat'
import {useTimeZone} from '../../../hooks/useTimeZone'

export const ActivityCard = ({
  activity,
  index,
  length,
  isCampaign,
  cardLoader,
}: {
  activity: Activity
  index: number
  length: number
  isCampaign: boolean
  cardLoader?: boolean | undefined
}) => {
  const {formatMessage} = useIntl()
  const {getDateValue} = useDateFormat()
  const {getTimeValue} = useTimeFormat()
  const {getTimeZoneValue} = useTimeZone()
  return (
    <>
      {(() => {
        switch (activity?.type) {
          case RequestLimits.INMAIL:
            return (
              <div className=' w-100 d-md-flex justify-content-md-center d-flex justify-content-start '>
                <div className='d-flex align-items-center me-2 position-relative'>
                  <img
                    src={toAbsoluteUrl('/media/icons/activity/inmail.svg')}
                    alt='inmail'
                    className='p-3 z-index-1 bg-white'
                  />
                  <div
                    className={`timeline-line ${
                      length - 1 === index && length !== 1 ? 'timeline-update-last' : ' '
                    } ${0 === index && length !== 1 ? 'timeline-update-first' : ' '} ${
                      length === 1 && 'timeline-update-only-one'
                    }`}
                  ></div>
                </div>
                <div className='card recent-activity py-md-4 mb-4'>
                  <div className='card-body  p-0'>
                    <div className='d-flex justify-content-between px-5 pt-3 pt-md-0'>
                      <div className='overflow-auto d-flex flex-column gap-2'>
                        <p className='fs-6 fw-semibold m-0 pt-3'>
                          &nbsp;{formatMessage({id: 'Sent an InMail to'})}&nbsp;
                          <span className='text-info'>
                            <a href={`${activity?.lead?.profileLinkedInURL}`} target='blank'>
                              {activity?.lead?.firstName}
                            </a>
                          </span>{' '}
                          {!isCampaign && (
                            <span>
                              &nbsp;{formatMessage({id: 'in'})}&nbsp;
                              <span className='text-info'>
                                <a href={`/campaigns`}>{activity?.campaign?.name}</a>
                              </span>{' '}
                              &nbsp;{formatMessage({id: 'campaign'})}&nbsp;
                            </span>
                          )}
                          {activity.updatedAt && (
                            <span>
                              {formatMessage({id: 'on'})}&nbsp;
                              <span>
                                {getDateValue(activity?.updatedAt?.toString())
                                  ? getDateValue(activity?.updatedAt?.toString())
                                  : DateTime.fromISO(
                                      activity?.updatedAt?.toString()
                                    ).toLocaleString(DateTime.DATE_MED)}
                                {activity?.updatedAt &&
                                  getTimeZoneValue(activity?.updatedAt?.toString())}
                              </span>
                              &nbsp;{formatMessage({id: 'at'})}&nbsp;
                              <span>
                                {getTimeValue(activity?.updatedAt?.toString())
                                  ? getTimeValue(activity?.updatedAt?.toString())
                                  : DateTime.fromISO(activity?.updatedAt).toFormat('H:m:s')}
                              </span>
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          case RequestLimits.VIEW:
            return (
              <div className=' w-100 d-md-flex justify-content-md-center d-flex justify-content-start '>
                <div className='d-flex align-items-center me-2 position-relative'>
                  <img
                    src={toAbsoluteUrl('/media/icons/activity/view.svg')}
                    alt='view'
                    className='p-3 z-index-1 bg-white'
                  />
                  <div
                    className={`timeline-line ${
                      length - 1 === index && length !== 1 ? 'timeline-update-last' : ' '
                    } ${0 === index && length !== 1 ? 'timeline-update-first' : ' '} ${
                      length === 1 && 'timeline-update-only-one'
                    }`}
                  ></div>
                </div>
                <div className='card recent-activity py-md-4 mb-4'>
                  <div className='card-body  p-0'>
                    <div className='d-flex justify-content-between px-5 pt-3 pt-md-0'>
                      <div className='overflow-auto d-flex flex-column gap-2'>
                        <p className='fs-6 fw-semibold m-0 pt-3'>
                          &nbsp;{formatMessage({id: 'Viewed profile of'})}&nbsp;
                          <span className='text-info'>
                            <a href={`${activity?.lead?.profileLinkedInURL}`} target='blank'>
                              {activity?.lead?.firstName}
                            </a>
                          </span>{' '}
                          {!isCampaign && (
                            <span>
                              &nbsp;{formatMessage({id: 'in'})}&nbsp;
                              <span className='text-info'>
                                <a href={`/campaigns`}>{activity?.campaign?.name}</a>
                              </span>{' '}
                              &nbsp;{formatMessage({id: 'campaign'})}&nbsp;
                            </span>
                          )}
                          {activity.updatedAt && (
                            <span>
                              {formatMessage({id: 'on'})}&nbsp;
                              <span>
                                {getDateValue(activity?.updatedAt?.toString())
                                  ? getDateValue(activity?.updatedAt?.toString())
                                  : DateTime.fromISO(
                                      activity?.updatedAt?.toString()
                                    ).toLocaleString(DateTime.DATE_MED)}
                                {activity?.updatedAt &&
                                  getTimeZoneValue(activity?.updatedAt?.toString())}
                              </span>
                              &nbsp;{formatMessage({id: 'at'})}&nbsp;
                              <span>
                                {getTimeValue(activity?.updatedAt?.toString())
                                  ? getTimeValue(activity?.updatedAt?.toString())
                                  : DateTime.fromISO(activity?.updatedAt).toFormat('H:m:s')}
                              </span>
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          case RequestLimits.MESSAGE:
            return (
              <div className='w-100 d-md-flex justify-content-md-center d-flex justify-content-start mh-50'>
                <div className='d-flex align-items-center me-2 position-relative'>
                  <img
                    src={toAbsoluteUrl('/media/icons/activity/message.svg')}
                    alt='message'
                    className='p-3 z-index-1 bg-white'
                  />

                  <div
                    className={`timeline-line ${
                      length - 1 === index && length !== 1 ? 'timeline-update-last' : ' '
                    } ${0 === index && length !== 1 ? 'timeline-update-first' : ' '} ${
                      length === 1 && 'timeline-update-only-one'
                    }`}
                  ></div>
                </div>

                <div className='card recent-activity py-md-4 mb-4 mt-2'>
                  <div className='card-body  p-0'>
                    <div className='d-flex justify-content-between px-5 pt-3 pt-md-0'>
                      <div className='overflow-auto d-flex flex-column gap-2'>
                        <p className='fs-6 fw-semibold m-0 pt-3'>
                          &nbsp;{formatMessage({id: 'Sent a message to'})}&nbsp;
                          <span className='text-info'>
                            <a href={`${activity?.lead?.profileLinkedInURL}`} target='blank'>
                              {activity?.lead?.firstName}
                            </a>
                          </span>{' '}
                          {!isCampaign && (
                            <span>
                              &nbsp;{formatMessage({id: 'in'})}&nbsp;
                              <span className='text-info'>
                                <a href={`/campaigns`}>{activity?.campaign?.name}</a>
                              </span>{' '}
                              &nbsp;{formatMessage({id: 'campaign'})}&nbsp;
                            </span>
                          )}
                          {activity.updatedAt && (
                            <span>
                              {formatMessage({id: 'on'})}&nbsp;
                              <span>
                                {getDateValue(activity?.updatedAt?.toString())
                                  ? getDateValue(activity?.updatedAt?.toString())
                                  : DateTime.fromISO(
                                      activity?.updatedAt?.toString()
                                    ).toLocaleString(DateTime.DATE_MED)}
                                {activity?.updatedAt &&
                                  getTimeZoneValue(activity?.updatedAt?.toString())}
                              </span>
                              &nbsp;{formatMessage({id: 'at'})}&nbsp;
                              <span>
                                {getTimeValue(activity?.updatedAt?.toString())
                                  ? getTimeValue(activity?.updatedAt?.toString())
                                  : DateTime.fromISO(activity?.updatedAt).toFormat('H:m:s')}
                              </span>
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          case RequestLimits.ENDORSEMENT:
            return (
              <div className='w-100 d-md-flex justify-content-md-center d-flex justify-content-start mh-50'>
                <div className='d-flex align-items-center me-2 position-relative'>
                  <img
                    src={toAbsoluteUrl('/media/icons/activity/endorsement.svg')}
                    alt='endorsement'
                    className='p-3 z-index-1 bg-white'
                  />

                  <div
                    className={`timeline-line ${
                      length - 1 === index && length !== 1 ? 'timeline-update-last' : ' '
                    } ${0 === index && length !== 1 ? 'timeline-update-first' : ' '} ${
                      length === 1 && 'timeline-update-only-one'
                    }`}
                  ></div>
                </div>

                <div className='card recent-activity py-md-4 mb-4 mt-2'>
                  <div className='card-body p-0'>
                    <div className='d-flex justify-content-between px-5 pt-3 pt-md-0'>
                      <div className='overflow-auto d-flex flex-column gap-2'>
                        <p className='fs-6 fw-semibold m-0 pt-3'>
                          &nbsp;{formatMessage({id: 'Your profile has been endorsed by'})}&nbsp;
                          <span className='text-info'>
                            <a href={`${activity?.lead?.profileLinkedInURL}`} target='blank'>
                              {activity?.lead?.firstName}
                            </a>
                          </span>{' '}
                          {!isCampaign && (
                            <span>
                              &nbsp;{formatMessage({id: 'in'})}&nbsp;
                              <span className='text-info'>
                                <a href={`/campaigns`}>{activity?.campaign?.name}</a>
                              </span>{' '}
                              &nbsp;{formatMessage({id: 'campaign'})}&nbsp;
                            </span>
                          )}
                          {activity.updatedAt && (
                            <span>
                              {formatMessage({id: 'on'})}&nbsp;
                              <span>
                                {getDateValue(activity?.updatedAt?.toString())
                                  ? getDateValue(activity?.updatedAt?.toString())
                                  : DateTime.fromISO(
                                      activity?.updatedAt?.toString()
                                    ).toLocaleString(DateTime.DATE_MED)}
                                {activity?.updatedAt &&
                                  getTimeZoneValue(activity?.updatedAt?.toString())}
                              </span>
                              &nbsp;{formatMessage({id: 'at'})}&nbsp;
                              <span>
                                {getTimeValue(activity?.updatedAt?.toString())
                                  ? getTimeValue(activity?.updatedAt?.toString())
                                  : DateTime.fromISO(activity?.updatedAt).toFormat('H:m:s')}
                              </span>
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          case RequestLimits.LIKE:
            return (
              <div className='w-100 d-md-flex justify-content-md-center d-flex justify-content-start mh-50'>
                <div className='d-flex align-items-center me-2 position-relative'>
                  <img
                    src={toAbsoluteUrl('/media/icons/activity/like.svg')}
                    alt='like'
                    className='p-3 z-index-1 bg-white'
                  />

                  <div
                    className={`timeline-line ${
                      length - 1 === index && length !== 1 ? 'timeline-update-last' : ' '
                    } ${0 === index && length !== 1 ? 'timeline-update-first' : ' '} ${
                      length === 1 && 'timeline-update-only-one'
                    }`}
                  ></div>
                </div>

                <div className='card recent-activity py-md-4 mb-4 mt-2'>
                  <div className='card-body  p-0'>
                    <div className='d-flex justify-content-between px-5 pt-3 pt-md-0'>
                      <div className='overflow-auto d-flex flex-column gap-2'>
                        <p className='fs-6 fw-semibold m-0 pt-3'>
                          &nbsp;{formatMessage({id: 'Liked a post of'})}&nbsp;
                          <span className='text-info'>
                            <a href={`${activity?.lead?.profileLinkedInURL}`} target='blank'>
                              {activity?.lead?.firstName}
                            </a>
                          </span>{' '}
                          {!isCampaign && (
                            <span>
                              &nbsp;{formatMessage({id: 'in'})}&nbsp;
                              <span className='text-info'>
                                <a href={`/campaigns`}>{activity?.campaign?.name}</a>
                              </span>{' '}
                              &nbsp;{formatMessage({id: 'campaign'})}&nbsp;
                            </span>
                          )}
                          {activity.updatedAt && (
                            <span>
                              {formatMessage({id: 'on'})}&nbsp;
                              <span>
                                {getDateValue(activity?.updatedAt?.toString())
                                  ? getDateValue(activity?.updatedAt?.toString())
                                  : DateTime.fromISO(
                                      activity?.updatedAt?.toString()
                                    ).toLocaleString(DateTime.DATE_MED)}
                                {activity?.updatedAt &&
                                  getTimeZoneValue(activity?.updatedAt?.toString())}
                              </span>
                              &nbsp;{formatMessage({id: 'at'})}&nbsp;
                              <span>
                                {getTimeValue(activity?.updatedAt?.toString())
                                  ? getTimeValue(activity?.updatedAt?.toString())
                                  : DateTime.fromISO(activity?.updatedAt).toFormat('H:m:s')}
                              </span>
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          case RequestLimits.FOLLOW:
            return (
              <div className='w-100 d-md-flex justify-content-md-center d-flex justify-content-start mh-50'>
                <div className='d-flex align-items-center me-2 position-relative'>
                  <img
                    src={toAbsoluteUrl('/media/icons/activity/follow.svg')}
                    alt='follow'
                    className='p-3 z-index-1 bg-white'
                  />

                  <div
                    className={`timeline-line ${
                      length - 1 === index && length !== 1 ? 'timeline-update-last' : ' '
                    } ${0 === index && length !== 1 ? 'timeline-update-first' : ' '} ${
                      length === 1 && 'timeline-update-only-one'
                    }`}
                  ></div>
                </div>

                <div className='card recent-activity py-md-4 mb-4 mt-2'>
                  <div className='card-body  p-0'>
                    <div className='d-flex justify-content-between px-5 pt-3 pt-md-0'>
                      <div className='overflow-auto d-flex flex-column gap-2'>
                        <p className='fs-6 fw-semibold m-0 pt-3'>
                          &nbsp; {formatMessage({id: 'Followed'})}&nbsp;
                          <span className='text-info'>
                            <a href={`${activity?.lead?.profileLinkedInURL}`} target='blank'>
                              {activity?.lead?.firstName}
                            </a>
                          </span>{' '}
                          {!isCampaign && (
                            <span>
                              &nbsp;{formatMessage({id: 'in'})}&nbsp;
                              <span className='text-info'>
                                <a href={`/campaigns`}>{activity?.campaign?.name}</a>
                              </span>{' '}
                              &nbsp;{formatMessage({id: 'campaign'})}&nbsp;
                            </span>
                          )}
                          {activity.updatedAt && (
                            <span>
                              {formatMessage({id: 'on'})}&nbsp;
                              <span>
                                {getDateValue(activity?.updatedAt?.toString())
                                  ? getDateValue(activity?.updatedAt?.toString())
                                  : DateTime.fromISO(
                                      activity?.updatedAt?.toString()
                                    ).toLocaleString(DateTime.DATE_MED)}
                                {activity?.updatedAt &&
                                  getTimeZoneValue(activity?.updatedAt?.toString())}
                              </span>
                              &nbsp;{formatMessage({id: 'at'})}&nbsp;
                              <span>
                                {getTimeValue(activity?.updatedAt?.toString())
                                  ? getTimeValue(activity?.updatedAt?.toString())
                                  : DateTime.fromISO(activity?.updatedAt).toFormat('H:m:s')}
                              </span>
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          case RequestLimits.REQUEST:
            return (
              <div className='w-100 d-md-flex justify-content-md-center d-flex justify-content-start mh-50'>
                <div className='d-flex align-items-center me-1 position-relative'>
                  <img
                    src={toAbsoluteUrl('/media/icons/activity/request.svg')}
                    alt='request'
                    className='p-3 z-index-1 bg-white'
                  />

                  <div
                    className={`timeline-line ${
                      length - 1 === index && length !== 1 ? 'timeline-update-last' : ' '
                    } ${0 === index && length !== 1 ? 'timeline-update-first' : ' '} ${
                      length === 1 && 'timeline-update-only-one'
                    }`}
                  ></div>
                </div>

                <div className='card recent-activity py-md-4 mb-4 mt-2'>
                  <div className='card-body  p-0'>
                    <div className='d-flex justify-content-between px-5 pt-3 pt-md-0'>
                      <div className='overflow-auto d-flex flex-column gap-2'>
                        <p className='fs-6 fw-semibold m-0 pt-3'>
                          &nbsp;{formatMessage({id: 'Connection request was sent to'})}&nbsp;
                          <span className='text-info'>
                            <a href={`${activity?.lead?.profileLinkedInURL}`} target='blank'>
                              {activity?.lead?.firstName}
                            </a>
                          </span>{' '}
                          {!isCampaign && (
                            <span>
                              &nbsp;{formatMessage({id: 'in'})}&nbsp;
                              <span className='text-info'>
                                <a href={`/campaigns`}>{activity?.campaign?.name}</a>
                              </span>{' '}
                              &nbsp;{formatMessage({id: 'campaign'})}&nbsp;
                            </span>
                          )}
                          {activity.updatedAt && (
                            <span>
                              {formatMessage({id: 'on'})}&nbsp;
                              <span>
                                {getDateValue(activity?.updatedAt?.toString())
                                  ? getDateValue(activity?.updatedAt?.toString())
                                  : DateTime.fromISO(
                                      activity?.updatedAt?.toString()
                                    ).toLocaleString(DateTime.DATE_MED)}
                                {activity?.updatedAt &&
                                  getTimeZoneValue(activity?.updatedAt?.toString())}
                              </span>
                              &nbsp;{formatMessage({id: 'at'})}&nbsp;
                              <span>
                                {getTimeValue(activity?.updatedAt?.toString())
                                  ? getTimeValue(activity?.updatedAt?.toString())
                                  : DateTime.fromISO(activity?.updatedAt).toFormat('H:m:s')}
                              </span>
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          case RequestLimits.EMAILREQUEST:
            return (
              <div className='w-100 d-md-flex justify-content-md-center d-flex justify-content-start mh-50'>
                <div className='d-flex align-items-center me-2 position-relative'>
                  <img
                    src={toAbsoluteUrl('/media/icons/activity/email_request.svg')}
                    alt='email_request'
                    className='p-3 z-index-1 bg-white'
                  />

                  <div
                    className={`timeline-line ${
                      length - 1 === index && length !== 1 ? 'timeline-update-last' : ' '
                    } ${0 === index && length !== 1 ? 'timeline-update-first' : ' '} ${
                      length === 1 && 'timeline-update-only-one'
                    }`}
                  ></div>
                </div>

                <div className='card recent-activity py-md-4 mb-4 mt-2'>
                  <div className='card-body  p-0'>
                    <div className='d-flex justify-content-between px-5 pt-3 pt-md-0'>
                      <div className='overflow-auto d-flex flex-column gap-2'>
                        <p className='fs-6 fw-semibold m-0 pt-3'>
                          &nbsp;{formatMessage({id: 'Email request sent to'})}&nbsp;
                          <span className='text-info'>
                            <a href={`${activity?.lead?.profileLinkedInURL}`} target='blank'>
                              {activity?.lead?.firstName}
                            </a>
                          </span>{' '}
                          {!isCampaign && (
                            <span>
                              &nbsp;{formatMessage({id: 'in'})}&nbsp;
                              <span className='text-info'>
                                <a href={`/campaigns`}>{activity?.campaign?.name}</a>
                              </span>{' '}
                              &nbsp;{formatMessage({id: 'campaign'})}&nbsp;
                            </span>
                          )}
                          {activity.updatedAt && (
                            <span>
                              {formatMessage({id: 'on'})}&nbsp;
                              <span>
                                {getDateValue(activity?.updatedAt?.toString())
                                  ? getDateValue(activity?.updatedAt?.toString())
                                  : DateTime.fromISO(
                                      activity?.updatedAt?.toString()
                                    ).toLocaleString(DateTime.DATE_MED)}
                                {activity?.updatedAt &&
                                  getTimeZoneValue(activity?.updatedAt?.toString())}
                              </span>
                              &nbsp;{formatMessage({id: 'at'})}&nbsp;
                              <span>
                                {getTimeValue(activity?.updatedAt?.toString())
                                  ? getTimeValue(activity?.updatedAt?.toString())
                                  : DateTime.fromISO(activity?.updatedAt).toFormat('H:m:s')}
                              </span>
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          case RequestLimits.SEARCH:
            return (
              <div className='w-100 d-md-flex justify-content-md-center d-flex justify-content-start mh-50'>
                <div className='d-flex align-items-center me-2 position-relative'>
                  <img
                    src={toAbsoluteUrl('/media/icons/activity/search.svg')}
                    alt='search'
                    className='p-3 z-index-1 bg-white'
                  />

                  <div
                    className={`timeline-line ${
                      length - 1 === index && length !== 1 ? 'timeline-update-last' : ' '
                    } ${0 === index && length !== 1 ? 'timeline-update-first' : ' '} ${
                      length === 1 && 'timeline-update-only-one'
                    }`}
                  ></div>
                </div>

                <div className='card recent-activity py-md-4 mb-4 mt-2'>
                  <div className='card-body  p-0'>
                    <div className='d-flex justify-content-between px-5 pt-3 pt-md-0'>
                      <div className='overflow-auto d-flex flex-column gap-2'>
                        <p className='fs-6 fw-semibold m-0 pt-3'>
                          &nbsp;{formatMessage({id: 'Searched for'})}&nbsp;
                          <span className='text-info'>
                            <a href={`${activity?.lead?.profileLinkedInURL}`} target='blank'>
                              {activity?.lead?.firstName}
                            </a>
                          </span>{' '}
                          {!isCampaign && (
                            <span>
                              &nbsp;{formatMessage({id: 'in'})}&nbsp;
                              <span className='text-info'>
                                <a href={`/campaigns`}>{activity?.campaign?.name}</a>
                              </span>{' '}
                              &nbsp;{formatMessage({id: 'campaign'})}&nbsp;
                            </span>
                          )}
                          {activity.updatedAt && (
                            <span>
                              {formatMessage({id: 'on'})}&nbsp;
                              <span>
                                {getDateValue(activity?.updatedAt?.toString())
                                  ? getDateValue(activity?.updatedAt?.toString())
                                  : DateTime.fromISO(
                                      activity?.updatedAt?.toString()
                                    ).toLocaleString(DateTime.DATE_MED)}
                                {activity?.updatedAt &&
                                  getTimeZoneValue(activity?.updatedAt?.toString())}
                              </span>
                              &nbsp;{formatMessage({id: 'at'})}&nbsp;
                              <span>
                                {getTimeValue(activity?.updatedAt?.toString())
                                  ? getTimeValue(activity?.updatedAt?.toString())
                                  : DateTime.fromISO(activity?.updatedAt).toFormat('H:m:s')}
                              </span>
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
        }
      })()}{' '}
    </>
  )
}
