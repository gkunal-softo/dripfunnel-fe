import {FaEye} from 'react-icons/fa'
import {FaUser} from 'react-icons/fa'
import {Activity} from '../core/models/Activity'
import {useIntl} from 'react-intl'
import {RequestLimits } from '../core/_constant'

export const ActivityCard = ({
  activity,
  index,
  length,
}: {
  activity: Activity
  index: number
  length: number
}) => {
  const {formatMessage} = useIntl()
  return (
    <>
      {(() => {
        switch (activity?.type) {
          case RequestLimits.INMAIL:
            return (
              <div className=' w-100 d-md-flex justify-content-md-center d-flex justify-content-start '>
                <div className='d-flex align-items-center me-2 position-relative'>
                  <FaUser
                    size={10}
                    color='blue'
                    className='w-25px h-25px w-md-40px h-md-25px z-index-1'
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
                        <p className='fs-6 fw-semibold m-0'>
                          {formatMessage({id: ' Viewed profile of '})}
                          <span className='text-info'>{activity?.lead.firstName}</span>{' '}
                          {formatMessage({id: ' in '})}
                          <span className='text-info'>{activity?.campaign.name}</span>{' '}
                          {formatMessage({id: ' campaign'})}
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
                  <FaEye
                    size={10}
                    color='blue'
                    className='w-25px h-25px w-md-40px h-md-25px z-index-1'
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
                        <p className='fs-6 fw-semibold m-0'>
                          {formatMessage({id: ' Viewed profile of '})}
                          <span className='text-info'>{activity?.lead.firstName}</span>{' '}
                          {formatMessage({id: ' in '})}
                          <span className='text-info'>{activity?.campaign.name}</span>{' '}
                          {formatMessage({id: ' campaign'})}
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
                  <FaEye
                    size={10}
                    color='blue'
                    className='w-25px h-25px w-md-40px h-md-25px z-index-1'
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
                        <p className='fs-6 fw-semibold m-0'>
                          {formatMessage({id: ' Viewed profile of '})}
                          <span className='text-info'>{activity?.lead.firstName}</span>{' '}
                          {formatMessage({id: ' in '})}
                          <span className='text-info'>{activity?.campaign.name}</span>{' '}
                          {formatMessage({id: ' campaign'})}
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
                  <FaEye
                    size={10}
                    color='blue'
                    className='w-25px h-25px w-md-40px h-md-25px z-index-1'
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
                        <p className='fs-6 fw-semibold m-0'>
                          {formatMessage({id: ' Viewed profile of '})}
                          <span className='text-info'>{activity?.lead.firstName}</span>{' '}
                          {formatMessage({id: ' in '})}
                          <span className='text-info'>{activity?.campaign.name}</span>{' '}
                          {formatMessage({id: ' campaign'})}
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
                  <FaEye
                    size={10}
                    color='blue'
                    className='w-25px h-25px w-md-40px h-md-25px z-index-1'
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
                        <p className='fs-6 fw-semibold m-0'>
                          {formatMessage({id: ' Viewed profile of '})}
                          <span className='text-info'>{activity?.lead.firstName}</span>{' '}
                          {formatMessage({id: ' in '})}
                          <span className='text-info'>{activity?.campaign.name}</span>{' '}
                          {formatMessage({id: ' campaign'})}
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
                <div className='d-flex align-items-center me-2 position-relative'>
                  <FaEye
                    size={10}
                    color='blue'
                    className='w-25px h-25px w-md-40px h-md-25px z-index-1'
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
                        <p className='fs-6 fw-semibold m-0'>
                          {formatMessage({id: ' Viewed profile of '})}
                          <span className='text-info'>{activity?.lead.firstName}</span>{' '}
                          {formatMessage({id: ' in '})}
                          <span className='text-info'>{activity?.campaign.name}</span>{' '}
                          {formatMessage({id: ' campaign'})}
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
                  <FaEye
                    size={10}
                    color='blue'
                    className='w-25px h-25px w-md-40px h-md-25px z-index-1'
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
                        <p className='fs-6 fw-semibold m-0'>
                          {formatMessage({id: ' Viewed profile of '})}
                          <span className='text-info'>{activity?.lead.firstName}</span>{' '}
                          {formatMessage({id: ' in '})}
                          <span className='text-info'>{activity?.campaign.name}</span>{' '}
                          {formatMessage({id: ' campaign'})}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
        }
      })()}
    </>
  )
}
