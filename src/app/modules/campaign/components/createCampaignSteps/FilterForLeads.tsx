import React, {useEffect, useState} from 'react'
import {useIntl} from 'react-intl'
import '../../styles/_campaign.scss'

export const FilterForLeads = ({
  setExcludeOtherCampaignLead,
  excludeOtherCampaignLead,
  setExcludeTeamCampaignLead,
  excludeTeamCampaignLead,
  setIsClicked,
  isSetting,
}: {
  setExcludeOtherCampaignLead?: any
  excludeOtherCampaignLead?: boolean
  setExcludeTeamCampaignLead?: any
  excludeTeamCampaignLead?: boolean
  setIsClicked?: any
  isSetting?: boolean
}) => {
  const {formatMessage} = useIntl()

  console.log(excludeTeamCampaignLead, ' team ', excludeOtherCampaignLead, ' other ')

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
                onChange={(e) => {
                  setExcludeOtherCampaignLead && setExcludeOtherCampaignLead(e.target.checked)
                  isSetting && setIsClicked(true)
                }}
                checked={excludeOtherCampaignLead}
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
                onChange={(e) => {
                  setExcludeTeamCampaignLead && setExcludeTeamCampaignLead(e.target.checked)
                  isSetting && setIsClicked(true)
                }}
                checked={excludeTeamCampaignLead}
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
