import React, {useState} from 'react'
import {useIntl} from 'react-intl'
import '../../styles/_campaign.scss'

export const FilterForLeads = ({
  setExcludeOtherCampaignLead,
  excludeOtherCampaignLead,
  setExcludeTeamCampaignLead,
  excludeTeamCampaignLead,
}: {
  setExcludeOtherCampaignLead?: React.Dispatch<React.SetStateAction<boolean>>
  excludeOtherCampaignLead?: boolean
  setExcludeTeamCampaignLead?: React.Dispatch<React.SetStateAction<boolean>>
  excludeTeamCampaignLead?: boolean
}) => {
  const {formatMessage} = useIntl()

  return (
    <>
      <div className='filter-selection'>
        <div className='card mt-0 fs-6 flex-row mb-md-4 mb-8 '>
          <div className='ms-8'>
            <div className=' fw-bold mb-1'>
              {formatMessage({id: 'Do not add a lead to the Campaign if:'})}
            </div>
            <div className='d-flex justify-content-start gap-5 mt-8'>
              <input
                className='mt-2'
                type='checkbox'
                value={excludeTeamCampaignLead ? '1' : '0'}
                onChange={(e) =>
                  setExcludeTeamCampaignLead && setExcludeTeamCampaignLead(e.target.checked)
                }
              />{' '}
              <label>
                {formatMessage({id: 'Same leads found in an other campaigns'})}
                <span>{formatMessage({id: '(recommended)'})}</span>
              </label>
            </div>
            <div className='d-flex justify-content-start gap-5 mt-8'>
              <input
                className='mt-2'
                type='checkbox'
                value={excludeOtherCampaignLead ? '1' : '0'}
                onChange={(e) =>
                  setExcludeOtherCampaignLead && setExcludeOtherCampaignLead(e.target.checked)
                }
              />
              <label>
                {formatMessage({id: 'Same leads found in campaigns of your team members'})}
                <span>{formatMessage({id: '(recommended)'})}</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
