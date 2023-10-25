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

  return (
    <>
      <div className=''>
        <div className='mt-0 fs-6 flex-row mb-md-4 mb-8 '>
          <div className='ms-8'>
            <div className=' fw-bold mb-1'>
              {formatMessage({id: 'Do not add a lead to the Campaign if:'})}
            </div>
            <div className='d-flex justify-content-start gap-5 mt-8'>
              {/* <input
                        className='form-check-input col-form-label mt-2 form-check-input custom-checkbox'
                        type='checkbox'
                        onChange={(e) => setIsWeekendsInclude(e.target.checked)}
                        checked={isWeekendsInclude}
                      /> */}
              <input
                className='form-check-input col-form-label form-check-input custom-checkbox'
                type='checkbox'
                onChange={(e) => {
                  setExcludeOtherCampaignLead && setExcludeOtherCampaignLead(e.target.checked)
                  isSetting && setIsClicked(true)
                }}
                checked={excludeOtherCampaignLead}
              />{' '}
              <div>
                <span className='fw-bold'>
                  {formatMessage({id: 'Same leads found in an other campaigns'})}
                </span>
                <span className='fw-normal'>{formatMessage({id: '(recommended)'})}</span>
              </div>
            </div>
            <div className='d-flex justify-content-start gap-5 mt-8'>
              <input
                className='form-check-input col-form-label form-check-input custom-checkbox'
                type='checkbox'
                onChange={(e) => {
                  setExcludeTeamCampaignLead && setExcludeTeamCampaignLead(e.target.checked)
                  isSetting && setIsClicked(true)
                }}
                checked={excludeTeamCampaignLead}
              />
              <div>
                <span className='fw-bold'>
                  {formatMessage({id: 'Same leads found in campaigns of your team members'})}
                </span>
                <span className='fw-normal'>{formatMessage({id: '(recommended)'})}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
