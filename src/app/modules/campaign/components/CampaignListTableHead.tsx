import React from 'react'
import {useIntl} from 'react-intl'
import {CampaignListTableBody} from './CampaignListTableBody'
import '../styles/_campaign.scss'
import {campaignObject} from '../core/_models'

export const CampaignListTableHead = ({
  campaignsData,
  getCampaignsList,
}: {
  campaignsData: campaignObject[]
  getCampaignsList: () => void
}) => {
  const {formatMessage} = useIntl()
  return (
    <>
      <div className=' table-responsive'>
        <table className='table table-hover campaigns-table'>
          <thead>
            <tr className='bg-white p-3 table-head-text'>
              <th>{formatMessage({id: 'Name'})}</th>
              <th>{formatMessage({id: 'List of leads'})}</th>
              <th>{formatMessage({id: 'All leads'})}</th>
              <th>{formatMessage({id: 'Acceptance rate'})}</th>
              <th>{formatMessage({id: 'Reply rate'})}</th>
              <th>{formatMessage({id: 'Created'})}</th>
              <th>{formatMessage({id: 'Status'})}</th>
            </tr>
          </thead>
          <div className='mt-5'></div>
          {campaignsData.map((item: campaignObject) => (
            <>
              <CampaignListTableBody
                key={item.campaignId}
                name={item.name}
                campaignId={item.campaignId}
                progressPercent={'40'}
                listOfLeads={'1'}
                allLeads={'55'}
                acceptanceRate={'67'}
                replyRate={'100'}
                createdAtDate={item.createdAt}
                status={item.status}
                getCampaignsList={getCampaignsList}
                leadlistCount={item.leadlistCount}
                totalLeadsCount={item.totalLeadsCount}
              />
              <div className='mt-5'></div>
            </>
          ))}
        </table>
      </div>
    </>
  )
}
