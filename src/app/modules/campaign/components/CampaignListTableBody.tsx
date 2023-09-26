import React, {useState} from 'react'
import {useIntl} from 'react-intl'
import {toAbsoluteUrl} from '../../../../_metronic/helpers'

export const CampaignListTableBody = ({
  name,
  progressPercent,
  listOfLeads,
  allLeads,
  acceptanceRate,
  replyRate,
  createdAtDate,
}: {
  name: string
  progressPercent: string
  listOfLeads: string
  allLeads: string
  acceptanceRate: string
  replyRate: string
  createdAtDate: string
}) => {
  const {formatMessage} = useIntl()
  const [isToggled, setIsToggled] = useState(false)

  const toggle = () => {
    setIsToggled(!isToggled)
  }
  return (
    <>
      <tbody>
        <tr className='bg-white'>
          <td>
            <div className='d-flex justify-content-md-start'>
              <img
                className='me-3'
                src={toAbsoluteUrl('media/icons/investor/dummy_profile_user.svg')}
                height='55px'
                width='55px'
              />
              <div>
                {' '}
                <p className='' style={{color: '#b288d3'}}>
                  {name}
                </p>
                <div className='col-md-10 h-6px progress  w-90'>
                  <div
                    className='progress-bar'
                    role='progressbar'
                    style={{
                      width: `${progressPercent}%`,
                      backgroundColor: 'yellowgreen',
                    }}
                  ></div>
                </div>
                <p style={{color: 'yellowgreen', fontSize: '12px'}}>68</p>
              </div>
            </div>
          </td>
          <td style={{width: '20%'}}>
            <div className='d-flex justify-content-md-start mb-0'>
              <img
                className='mt-n4 me-2'
                src={toAbsoluteUrl('media/icons/investor/hamburger.svg')}
              />
              <p style={{color: '#b288d3'}} className='fw-bold'>
                {listOfLeads}
              </p>
            </div>
            <p className='mt-n2' style={{color: '#d6d6d6'}}>
              {formatMessage({id: 'Lists of leads'})}
            </p>
          </td>
          <td style={{width: '20%'}}>
            <div className='d-flex justify-content-md-start'>
              <img
                className='me-2'
                src={toAbsoluteUrl('media/icons/investor/user_icon_with_background.svg')}
                height='20px '
                width='20px'
              />
              <p style={{color: '#b288d3'}} className='fw-bold'>
                {allLeads}
              </p>
            </div>
            <p className='mt-n2' style={{color: '#d6d6d6'}}>
              {formatMessage({id: 'All leads'})}
            </p>
          </td>
          <td style={{width: '20%'}}>
            <p className='fw-bold'>{acceptanceRate}%</p>
            <p className='mt-n2' style={{color: '#d6d6d6'}}>
              {formatMessage({id: 'Acceptance rate'})}
            </p>
          </td>
          <td style={{width: '20%'}}>
            <p className='fw-bold'>{replyRate}%</p>
            <p className='mt-n2' style={{color: '#d6d6d6'}}>
              {formatMessage({id: 'Reply rate'})}
            </p>
          </td>
          <td style={{width: '30%'}}>
            <p style={{color: '#d6d6d6'}}>{createdAtDate}</p>
            <p className='mt-n2' style={{color: '#d6d6d6'}}>
              {formatMessage({id: 'Created'})}
            </p>
          </td>
          <td style={{width: '30%'}}>
            <div className='d-flex justify-content-md-start'>
              <p className='me-5 mt-n2 fw-bold active-text'>
                {isToggled ? 'Active' : 'Not active'}
              </p>
              <img
                src={toAbsoluteUrl('media/icons/investor/threeDots.svg')}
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
