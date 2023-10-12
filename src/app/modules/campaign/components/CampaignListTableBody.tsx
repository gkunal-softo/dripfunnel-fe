import React, {useState} from 'react'
import {useIntl} from 'react-intl'
import {toAbsoluteUrl} from '../../../../_metronic/helpers'
import '../styles/_campaign.scss'
import {useNavigate} from 'react-router-dom'

export const CampaignListTableBody = ({
  key,
  name,
  campaignId,
  progressPercent,
  listOfLeads,
  allLeads,
  acceptanceRate,
  replyRate,
  createdAtDate,
  status,
}: {
  key: number
  name: string
  campaignId: number
  progressPercent: string
  listOfLeads: string
  allLeads: string
  acceptanceRate: string
  replyRate: string
  createdAtDate: string
  status: string
}) => {
  const {formatMessage} = useIntl()
  const navigate = useNavigate()

  // useStates
  const [isToggled, setIsToggled] = useState<boolean>(status === 'INACTIVE' ? false : true)

  const toggle = () => {
    setIsToggled(!isToggled)
  }
  return (
    <>
      <tbody key={key}>
        <tr className='bg-white'>
          <td>
            <div
              className='d-flex justify-content-md-start cursor-pointer'
              onClick={() => navigate(`${campaignId}`)}
            >
              <img
                className='me-3'
                src={toAbsoluteUrl('/media/icons/investor/dummy_profile_user.svg')}
                height='55px'
                width='55px'
              />
              <div>
                {' '}
                <p className='table-body-dynamic-text'>{name}</p>
                <div className='col-md-10 h-6px progress  w-90'>
                  <div
                    className='progress-bar'
                    role='progressbar'
                    style={{
                      width: `${progressPercent}%`,
                    }}
                  ></div>
                </div>
                <p className='progress-bar-text'>68</p>
              </div>
            </div>
          </td>
          <td>
            <div className='d-flex justify-content-md-start mb-0'>
              <img
                className='mt-n4 me-2'
                src={toAbsoluteUrl('/media/icons/investor/hamburger.svg')}
              />
              <p className='fw-bold table-body-dynamic-text'>{listOfLeads}</p>
            </div>
            <p className='mt-n2 table-body-fix-text'>{formatMessage({id: 'Lists of leads'})}</p>
          </td>
          <td>
            <div className='d-flex justify-content-md-start'>
              <img
                className='me-2'
                src={toAbsoluteUrl('/media/icons/investor/user_icon_with_background.svg')}
                height='20px '
                width='20px'
              />
              <p className='fw-bold table-body-dynamic-text'>{allLeads}</p>
            </div>
            <p className='mt-n2 table-body-fix-text'>{formatMessage({id: 'All leads'})}</p>
          </td>
          <td>
            <p className='fw-bold'>{acceptanceRate}%</p>
            <p className='mt-n2 table-body-fix-text'>{formatMessage({id: 'Acceptance rate'})}</p>
          </td>
          <td>
            <p className='fw-bold'>{replyRate}%</p>
            <p className='mt-n2 table-body-fix-text'>{formatMessage({id: 'Reply rate'})}</p>
          </td>
          <td>
            <p className='table-body-fix-text'>{createdAtDate}</p>
            <p className='mt-n2 table-body-fix-text'>{formatMessage({id: 'Created'})}</p>
          </td>
          <td>
            <div className='d-flex justify-content-md-start'>
              <p className='me-5 mt-n2 fw-bold active-text'>
                {isToggled ? 'Active' : 'Not active'}
              </p>
              <img
                src={toAbsoluteUrl('/media/icons/investor/threeDots.svg')}
                height='15px'
                width='15px'
                className='mt-4'
              />
            </div>
            <div
              className={`toggle-button ${isToggled ? 'active' : 'not-active'} mt-n2`}
              onClick={toggle}
            >
              <div className='slider'></div>
            </div>
          </td>
        </tr>
      </tbody>
    </>
  )
}
