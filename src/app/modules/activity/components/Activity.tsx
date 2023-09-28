import {useEffect, useState} from 'react'
import {useIntl} from 'react-intl'
import {Form, Table} from 'react-bootstrap'
import '../styles/_activity.scss'
import {PageTitle} from '../../../../../src/_metronic/layout/core/index'
// @ts-ignore
import {toAbsoluteUrl} from '../../../../_metronic/helpers'
import {RangeSlider} from '../../wizards/components/RangeSlider'
import {getUserActivity} from '../core/_requests'
import {Limits} from '../core/_constant'

export function Activity() {
  const {formatMessage} = useIntl()
  const [difference, setDifference] = useState(5)
  const [activityControl, setActivityControl] = useState<any>()
  const perdaylimit = 40
  const rangeArr = [
    {rangeId: 5, range: '5'},
    {rangeId: 10, range: '10'},
  ]
  const defaultValue = [10, 15]
  const handleOnChangeRange = (rangeValue: any) => {
    setDifference(rangeValue)
  }

  const getActivity = async () => {
    try {
      const {
        data: {data: data, success},
      } = await getUserActivity()
      if (success) {
        setActivityControl(data)
      }
    } catch (err: any) {
      console.log(err)
    }
  }

  useEffect(() => {
    getActivity()
  }, [])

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
                    value={difference}
                  >
                    {rangeArr &&
                      rangeArr?.map(({rangeId, range}: any) => (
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
                    {activityControl && activityControl.emailRequest === Limits.EMAILREQUEST && (
                      <tr className='table-tbody-row'>
                        <td>{formatMessage({id: 'Profile Views'})}</td>
                        <td className='w-50 pt-5'>
                          <RangeSlider
                            initialValue={defaultValue}
                            difference={difference}
                            perDayLimit={perdaylimit}
                          />
                        </td>
                        <td>75</td>
                      </tr>
                    )}
                    {/* <tr className='table-tbody-row'>
                      <td>{formatMessage({id: 'Profile Views'})}</td>
                      <td className='w-50 pt-5'>
                        <RangeSlider
                          initialValue={defaultValue}
                          difference={difference}
                          perDayLimit={perdaylimit}
                        />
                      </td>
                      <td>75</td>
                    </tr>
                    <tr className='table-tbody-row'>
                      <td>{formatMessage({id: 'Post Likes'})}</td>
                      <td className='w-50 pt-5'>
                        <RangeSlider
                          initialValue={defaultValue}
                          difference={difference}
                          perDayLimit={perdaylimit}
                        />
                      </td>
                      <td>75</td>
                    </tr>
                    <tr className='table-tbody-row'>
                      <td>{formatMessage({id: 'Post Comments'})}</td>
                      <td className='w-50 pt-5'>
                        <RangeSlider
                          initialValue={defaultValue}
                          difference={difference}
                          perDayLimit={perdaylimit}
                        />
                      </td>
                      <td>75</td>
                    </tr>
                    <tr className='table-tbody-row'>
                      <td>{formatMessage({id: 'Messages'})}</td>
                      <td className='w-50 pt-5'>
                        <RangeSlider
                          initialValue={defaultValue}
                          difference={difference}
                          perDayLimit={perdaylimit}
                        />
                      </td>
                      <td>75</td>
                    </tr>
                    <tr className='table-tbody-row'>
                      <td>{formatMessage({id: 'Endorsements'})}</td>
                      <td className='w-50 pt-5'>
                        <RangeSlider
                          initialValue={defaultValue}
                          difference={difference}
                          perDayLimit={perdaylimit}
                        />
                      </td>
                      <td>75</td>
                    </tr> */}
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
