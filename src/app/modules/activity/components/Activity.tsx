import {useEffect, useState} from 'react'
import {useIntl} from 'react-intl'
import {Form, Table} from 'react-bootstrap'
import '../styles/_activity.scss'
import {PageTitle} from '../../../../../src/_metronic/layout/core/index'
// @ts-ignore
import {toAbsoluteUrl} from '../../../../_metronic/helpers'
import {RangeSlider} from '../../wizards/components/RangeSlider'
import {getUserActivity, updateUserActivity} from '../core/_requests'
import {Limits} from '../core/_constant'
import {LimitType} from '../core/models/LimitType'

export function Activity() {
  const {formatMessage} = useIntl()
  const [range, setRange] = useState<number>(0)
  const [activityControl, setActivityControl] = useState<LimitType>()
  const [userActivityLimitId, setUserActivityLimitId] = useState<number>(0)
  const [sliderValues, setSliderValues] = useState<[string, Limits][]>([])
  const [isDragged, setDragged] = useState<boolean>(false)
  const [initialRange, setInitialRange] = useState<undefined | number>()

  const rangeArr = [
    {rangeId: 5, range: 5},
    {rangeId: 10, range: 10},
  ]

  const defaultValue = [10, 15]
  const handleOnChangeRange = (rangeValue: number) => {
    setRange(rangeValue)
    setDragged(true)
  }

  useEffect(() => {
    if (isDragged) {
      const body: Record<string, string | number> = {}
      body['userActivityLimitId'] = userActivityLimitId
      body['range'] = range.toString()
      updateUserLimit(body)
    }
  }, [isDragged])

  const updateUserLimit = async (body: Record<string, string | number>) => {
    try {
      const {
        data: {success},
      } = await updateUserActivity(body)
      if (success) {
        getActivity()
        setDragged(false)
      }
    } catch (error) {
      console.log(error)
    }
  }

  const getActivity = async () => {
    try {
      const {
        data: {data: data, success},
      } = await getUserActivity()
      if (success) {
        setRange(+data.range)
        setActivityControl(data)
        setUserActivityLimitId(data.userActivityLimitId)
      }
    } catch (err: any) {
      console.log(err)
    }
  }

  useEffect(() => {
    getActivity()
  }, [])

  useEffect(() => {
    if (activityControl) {
      setSliderValues(Object.entries(activityControl).slice(0, 8))
      setInitialRange(activityControl.range)
    }
  }, [activityControl])
  return (
    <>
      <PageTitle
        // breadcrumbs={<></>}
        description={formatMessage({id: 'Activity'})}
      >
        {formatMessage({id: 'Activity'})}
      </PageTitle>
      <div className='d-md-flex flex-md-row d-flex flex-column'>
        <div className='settings-profile-container activity-control'>
          <div className='card row'>
            <div className='card-body'>
              <div className='d-md-flex justify-content-between'>
                <div>
                  <h1 className='activity-heading fw-bold fs-4 text-dark mb-4'>
                    {formatMessage({id: "Today's Usage"})}
                  </h1>
                </div>
                <div>
                  <select
                    name=''
                    id=''
                    className=' form-select mb-3 height-36px d-flex align-items-center font-weight-400 font-size-12 cursor-pointer pb-2'
                    onChange={(e) => handleOnChangeRange(parseInt(e.target.value))}
                    value={range}
                  >
                    {rangeArr &&
                      rangeArr?.map(({rangeId, range}: {rangeId: number; range: number}) => (
                        <option value={rangeId} key={rangeId}>
                          {range}
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              <div className='table table-responsive h-100'>
                <Table className='w-100'>
                  <tbody>
                    {activityControl &&
                      Object.entries(activityControl)
                        .slice(0, 8)
                        .map(
                          (
                            activity: [
                              string,
                              {
                                full: number
                                userLimit: number
                                limited: number
                              },
                            ],
                            index: number
                          ) => (
                            <tr className='table-tbody-row' key={activity[0]}>
                              <td>
                                {(() => {
                                  switch (activity[0]) {
                                    case Limits.EMAILREQUEST:
                                      return formatMessage({id: 'Email Request'})
                                    case Limits.VIEWS:
                                      return formatMessage({id: 'Profile Views'})
                                    case Limits.LIKES:
                                      return formatMessage({id: 'Post Likes'})
                                    case Limits.FOLLOWS:
                                      return formatMessage({id: 'Follows'})
                                    case Limits.INMAIL:
                                      return formatMessage({id: 'Mail'})
                                    case Limits.ENDORSEMENTS:
                                      return formatMessage({id: 'Endorsements'})
                                    case Limits.MESSAGE:
                                      return formatMessage({id: 'Messages'})
                                    case Limits.REQUEST:
                                      return formatMessage({id: 'Request'})
                                    default:
                                      return ''
                                  }
                                })()}
                              </td>
                              <td className='w-75 pt-5'>
                                <RangeSlider
                                  initialValue={
                                    activity[1].userLimit
                                      ? [activity[1].userLimit - range, activity[1].userLimit]
                                      : defaultValue
                                  }
                                  difference={range}
                                  perDayLimit={activity[1].limited}
                                  currentSlider={sliderValues[index]}
                                  userActivityLimitId={userActivityLimitId}
                                  initialRange={initialRange}
                                  setInitialRange={setInitialRange}
                                />
                              </td>
                              <td>{activity[1].full}</td>
                            </tr>
                          )
                        )}
                  </tbody>
                </Table>
              </div>
            </div>
          </div>
        </div>
        <div className='settings-profile-container profile-shield'>
          <div className='card row'>
            <div className='card-body'>
              <div>
                <div>
                  {' '}
                  <img
                    alt='Logo'
                    src={toAbsoluteUrl('/media/logos/default-dark.svg')}
                    className='h-50px h-lg-100px w-md-100'
                  />
                </div>
                <div className='mt-5'>
                  <div className='d-flex justify-content-between'>
                    <h1 className='activity-heading fw-bold fs-4 text-dark mb-4'>
                      {formatMessage({id: 'LinkedIn Profile Shield'})}
                    </h1>{' '}
                    <Form.Check type='switch' id='custom-switch' />
                  </div>
                  <div>
                    <p>
                      {' '}
                      {formatMessage({
                        id: 'Advanced safety feature that ensures gradual growth of your LinkedIn Performance and may adjust your daily connecting and messaging limits in order to avoid your account from being flagged by Linkedin for excessive activity.',
                      })}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

