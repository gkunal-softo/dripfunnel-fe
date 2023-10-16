import React, {useEffect, useState} from 'react'
import {useIntl} from 'react-intl'
import {toAbsoluteUrl} from '../../../../../_metronic/helpers'
import '../../styles/_campaign.scss'
import {getLeadList} from '../../../leads/core/_requests'
import {useParams} from 'react-router-dom'
import {toast} from 'react-toastify'
import {Spinner} from '../../../widgets/components/General/Spinner'

export const AudiencePageAnalytics = () => {
  const {formatMessage} = useIntl()
  const [leadList, setLeadList] = useState([])
  const {campaignId} = useParams()
  const [loader, setLoader] = useState<boolean>()

  const getListOfList = async () => {
    try {
      setLoader(true)
      if (campaignId) {
        const campaignValue = parseInt(campaignId, 10)
        const {
          data: {success, errors, data},
        } = await getLeadList(campaignValue)
        if (success) {
          setLeadList(data)
          setLoader(false)
        } else {
          setLoader(false)
          errors.forEach((error: string) => {
            toast.error(formatMessage({id: error}))
          })
        }
      }
    } catch (error: any) {
      setLoader(false)
      console.log(error)
    }
  }

  useEffect(() => {
    getListOfList()
  }, [])

  return (
    <>
      {loader ? (
        <Spinner />
      ) : (
        <>
          <div className='w-100 bg-white p-5 d-flex justify-content-between'>
            <h4>{formatMessage({id: 'Lists of Leads'})}</h4>
            <button className='btn add-lead-analytics-btn text-white'>
              {formatMessage({id: 'Add leads'})}
            </button>
          </div>
          <div className='table-responsive'>
            <table className='table table-hover campaigns-table'>
              <tbody className=''>
                {leadList &&
                  leadList.map((lead: any) => (
                    <tr className='bg-white'>
                      <td>
                        <div className='d-flex justify-content-md-start  align-items-center'>
                          <img
                            className='me-3 rounded-circle'
                            src={toAbsoluteUrl('/media/icons/investor/dummy_profile_user.svg')}
                            height='55px'
                            width='55px'
                          />
                          <div>
                            {' '}
                            <p className='table-body-dynamic-text'>{lead?.name}</p>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className='d-flex justify-content-md-start mb-0'>
                          <img
                            className='me-2'
                            src={toAbsoluteUrl(
                              '/media/icons/investor/user_icon_with_background.svg'
                            )}
                            height='20px'
                            width='20px'
                          />
                          <p className='fw-bold table-body-dynamic-text'>0</p>
                        </div>
                        <p className='mt-n2 table-body-fix-text'>
                          {formatMessage({id: 'All leads'})}
                        </p>
                      </td>
                      <td className='w-25'>
                        <div className='d-flex justify-content-md-start'>
                          <img
                            className='me-3 rounded-circle'
                            src={toAbsoluteUrl('/media/icons/investor/dummy_profile_user.svg')}
                            height='55px'
                            width='55px'
                          />
                          <div>
                            {' '}
                            <p>
                              {formatMessage({id: 'Retreived from'})}
                              <span className='table-body-dynamic-text'>
                                {formatMessage({id: ' URLs'})}
                              </span>
                            </p>
                            <p className='mt-n3 table-body-dynamic-text'>
                              {formatMessage({id: 'View report'})}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td>
                        <p className='fw-bold'>0%</p>
                        <p className='mt-n2 table-body-fix-text'>
                          {formatMessage({id: 'Acceptance rate'})}
                        </p>
                      </td>
                      <td>
                        <p className='fw-bold'>0%</p>
                        <p className='mt-n2 table-body-fix-text'>
                          {formatMessage({id: 'Reply rate'})}
                        </p>
                      </td>
                      <td>
                        <p className='table-body-fix-text'>
                          Sep 28, 2023{' '}
                          <span>
                            <img
                              className='ms-2 mt-4'
                              src={toAbsoluteUrl('/media/icons/investor/threeDots.svg')}
                            />
                          </span>
                        </p>
                        <p className='mt-n2 table-body-fix-text'>
                          {formatMessage({id: 'Creation Date'})}
                        </p>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
          <div className='d-flex justify-content-start p-5'>
            <div className='dropdown-text'>{formatMessage({id: 'View:'})}</div>
            <div className='mt-n3 ms-4 custom-dropdown'>
              <select className='form-select form-select-solid form-select-lg bg-white'>
                <option value=''>{formatMessage({id: '10'})}</option>
                <option value=''>{formatMessage({id: '25'})}</option>
                <option value=''>{formatMessage({id: '50'})}</option>
                <option value=''>{formatMessage({id: '75'})}</option>
                <option value=''>{formatMessage({id: '100'})}</option>
              </select>
            </div>
          </div>
        </>
      )}
    </>
  )
}
